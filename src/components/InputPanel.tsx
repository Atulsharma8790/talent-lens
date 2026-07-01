'use client'

import { useState, useRef } from 'react'
import { Search, FileText, Loader2, Upload, X, ChevronRight } from 'lucide-react'
import type { InputMode, Attachment } from '@/lib/types'
import { useAuth } from '@/context/auth'

interface Props {
  onAnalyze: (content: string) => void
  loading: boolean
  error: string | null
  onNeedAuth: () => void
}

const PLACEHOLDER_RESUME = `Sarah Chen
Senior Data Scientist | sarah.chen@email.com | LinkedIn: linkedin.com/in/sarahchen

EXPERIENCE
Lead Data Scientist — FinTech AI (2021–Present)
- Built ML pipeline for credit risk scoring, reduced false positives by 34%
- Led a team of 4 data scientists; defined model governance standards
- Deployed production models on AWS SageMaker with A/B testing framework
- Developed NLP engine for transaction categorisation (BERT fine-tuned)

Data Scientist — E-commerce Platform (2018–2021)
- Recommendation engine using collaborative filtering (23% uplift in CTR)
- Time-series demand forecasting with LightGBM and Prophet
- A/B testing framework from scratch; ran 50+ experiments

SKILLS
Languages: Python, R, SQL
ML Frameworks: scikit-learn, TensorFlow, PyTorch, XGBoost, LightGBM
Cloud: AWS SageMaker, GCP Vertex AI, Azure ML
Data Engineering: Spark, Airflow, dbt, Snowflake
Visualization: Tableau, Plotly, Grafana
MLOps: MLflow, Kubeflow, Docker, GitHub Actions

EDUCATION
M.Sc. Statistics — Stanford University (2016–2018)
B.Sc. Mathematics — UC Berkeley (2012–2016)

CERTIFICATIONS
AWS Certified Machine Learning Specialty
Google Professional Data Engineer`

export function InputPanel({ onAnalyze, loading, error, onNeedAuth }: Props) {
  const { isUnlocked, getHeaders } = useAuth()
  const [mode, setMode] = useState<InputMode>('resume')
  const [text, setText] = useState('')
  const [attachment, setAttachment] = useState<Attachment | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    if (!isUnlocked) { onNeedAuth(); return }
    setUploading(true)
    setUploadError('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/extract', { method: 'POST', headers: getHeaders(), body: fd })
      const data = await res.json()
      if (res.status === 401) { onNeedAuth(); return }
      if (!res.ok) { setUploadError(data.error ?? 'Failed to read file.'); return }
      setAttachment({ id: `${Date.now()}`, name: data.name, size: data.size, extractedText: data.extractedText })
    } catch {
      setUploadError('Failed to process file. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  function buildContent(): string {
    if (mode === 'resume' && attachment) return attachment.extractedText
    return text.trim()
  }

  function handleSubmit() {
    const content = buildContent()
    if (!content || content.length < 50) return
    if (!isUnlocked) { onNeedAuth(); return }
    onAnalyze(content)
  }

  const canSubmit = !loading && !uploading && (
    (mode === 'resume' && attachment !== null) ||
    (mode !== 'resume' && text.trim().length >= 50)
  )

  return (
    <div className="max-w-[860px] mx-auto">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#C4B5FD] text-xs font-medium mb-5">
          <Search size={12} className="text-[#8B5CF6]" />
          AI-Powered Candidate Evaluation · Any Role · Any Domain
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight" style={{ color: 'var(--text-primary)' }}>
          Resume in.{' '}
          <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#06B6D4] bg-clip-text text-transparent">
            Candidate insight out.
          </span>
        </h1>
        <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>
          Upload any resume or paste a candidate profile. Get a structured skills breakdown tailored to their specific role and domain — not a hiring decision, a sharper lens.
        </p>
      </div>

      {/* Mode tabs */}
      <div className="flex gap-1 p-1 rounded-xl mb-6 w-fit mx-auto" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
        {([
          ['resume', 'Upload Resume', FileText],
          ['text', 'Paste Profile', FileText],
        ] as const).map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => { setMode(id); setText(''); setAttachment(null); setUploadError('') }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background: mode === id ? 'linear-gradient(135deg, #8B5CF6, #06B6D4)' : 'transparent',
              color: mode === id ? 'white' : 'var(--text-muted)',
            }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* Card */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
        {mode === 'resume' ? (
          <div className="p-6">
            {attachment ? (
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)' }}>
                <FileText size={18} className="text-[#8B5CF6] flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{attachment.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-dimmer)' }}>
                    {(attachment.size / 1024).toFixed(0)} KB · {attachment.extractedText.split(/\s+/).length} words extracted
                  </p>
                </div>
                <button onClick={() => setAttachment(null)} className="p-1 rounded-lg text-[#6B7F96] hover:text-red-400 transition-colors flex-shrink-0">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div
                onDragOver={e => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className="border-2 border-dashed rounded-xl px-4 py-10 text-center cursor-pointer transition-all duration-200 hover:border-[#8B5CF6]/60"
                style={{ borderColor: 'var(--border-mid)' }}
              >
                <input
                  ref={inputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
                  onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
                {uploading ? (
                  <Loader2 size={28} className="text-[#8B5CF6] animate-spin mx-auto mb-3" />
                ) : (
                  <Upload size={28} className="text-[#6B7F96] mx-auto mb-3" />
                )}
                <p className="text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                  {uploading ? 'Extracting resume text…' : 'Drop resume here or click to browse'}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-dimmer)' }}>PDF, Word, plain text, or image · Max 10 MB</p>
                {uploadError && <p className="text-xs text-red-400 mt-3">{uploadError}</p>}
              </div>
            )}
          </div>
        ) : (
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Candidate Profile</label>
              <button
                onClick={() => setText(PLACEHOLDER_RESUME)}
                className="text-xs transition-colors hover:opacity-80"
                style={{ color: 'var(--text-dimmer)' }}
              >
                Load example
              </button>
            </div>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Paste resume text, LinkedIn profile, or any candidate information here…"
              rows={14}
              className="w-full rounded-xl px-4 py-3 text-sm resize-none focus:outline-none transition-colors leading-relaxed input-themed"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
            />
            <p className="text-xs mt-2" style={{ color: 'var(--text-dimmer)' }}>{text.length} chars · minimum 50 needed</p>
          </div>
        )}

        {/* Action bar */}
        <div
          className="border-t px-6 py-4 flex items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-elevated)' }}
        >
          {error ? (
            <p className="text-sm text-red-400 flex-1">{error}</p>
          ) : (
            <p className="text-xs flex-1" style={{ color: 'var(--text-dimmer)' }}>
              {canSubmit ? 'Ready — analysis takes ~15–20 seconds' : mode === 'resume' ? 'Upload a resume to get started' : 'Paste candidate info above to get started'}
            </p>
          )}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: canSubmit ? 'linear-gradient(135deg, #8B5CF6, #06B6D4)' : 'var(--bg-chip)',
              boxShadow: canSubmit ? '0 0 30px rgba(139,92,246,0.35)' : 'none',
            }}
          >
            {loading ? (
              <><Loader2 size={15} className="animate-spin" /> Analysing…</>
            ) : (
              <><Search size={15} /> Analyse Candidate <ChevronRight size={15} /></>
            )}
          </button>
        </div>
      </div>

      {/* Feature chips */}
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        {[
          'Any role · any domain',
          'Adaptive skill dimensions',
          'Skills radar chart',
          'Tool & tech detection',
          'Interview question suggestions',
          'Red flag identification',
          'Hiring signal score',
        ].map(f => (
          <span key={f} className="text-xs px-3 py-1.5 rounded-full border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
            ✓ {f}
          </span>
        ))}
      </div>
    </div>
  )
}
