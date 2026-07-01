export const runtime = 'nodejs'

import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { detectAttachmentType, extractPdf, extractDocx, extractTxt } from '@/lib/extractors'
import { verifyPasscode, unauthorizedResponse } from '@/lib/auth'

const client = new Anthropic()

export async function POST(req: NextRequest) {
  if (!verifyPasscode(req.headers.get('x-access-code'))) return unauthorizedResponse()
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null

    if (!file) return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large. Maximum 10 MB.' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const type = detectAttachmentType(file.name, file.type)

    let extractedText = ''

    if (type === 'image') {
      const base64 = buffer.toString('base64')
      const mediaType = (file.type || 'image/png') as 'image/png' | 'image/jpeg' | 'image/gif' | 'image/webp'
      const msg = await client.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 2048,
        messages: [{
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: mediaType, data: base64 } },
            { type: 'text', text: 'This is a resume or professional profile. Extract all text content including name, contact info, work experience, skills, tools, education, and certifications. Preserve the structure.' },
          ],
        }],
      })
      extractedText = msg.content[0].type === 'text' ? msg.content[0].text : ''
    } else if (type === 'pdf') {
      extractedText = await extractPdf(buffer)
    } else if (type === 'docx') {
      extractedText = await extractDocx(buffer)
    } else {
      extractedText = extractTxt(buffer)
    }

    if (!extractedText.trim()) {
      return NextResponse.json({ error: 'Could not extract text from this file.' }, { status: 422 })
    }

    return NextResponse.json({ name: file.name, size: file.size, extractedText: extractedText.slice(0, 20000) })
  } catch (err) {
    console.error('Extract error:', err)
    return NextResponse.json({ error: 'Failed to process file.' }, { status: 500 })
  }
}
