'use client'

import { useState, useEffect } from 'react'
import { X, ShieldCheck } from 'lucide-react'

const SESSION_KEY = 'qa_analyzer_disclaimer_dismissed'

export function DisclaimerBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!sessionStorage.getItem(SESSION_KEY)) setVisible(true)
  }, [])

  function dismiss() {
    sessionStorage.setItem(SESSION_KEY, '1')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="w-full px-4 py-2.5 flex items-center gap-3 text-xs" style={{ background: 'rgba(139,92,246,0.08)', borderBottom: '1px solid rgba(139,92,246,0.2)' }}>
      <ShieldCheck size={14} className="text-[#A78BFA] flex-shrink-0" />
      <p className="flex-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        <strong className="text-[#C4B5FD]">Privacy & usage notice:</strong>{' '}
        This is a self-developed POC tool. Resume and candidate data is <strong>not stored</strong> — processing is stateless and in-memory. Content is sent to{' '}
        <a href="https://www.anthropic.com/privacy" target="_blank" rel="noopener noreferrer" className="underline text-[#A78BFA]">Anthropic&apos;s Claude API</a>
        {' '}for analysis only. <strong>Not a hiring decision tool</strong> — outputs are a structured evaluation lens across any role or domain, not a recruitment recommendation.
      </p>
      <button onClick={dismiss} className="p-1 rounded transition-colors hover:bg-white/[0.1] flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
        <X size={14} />
      </button>
    </div>
  )
}
