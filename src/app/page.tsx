'use client'

import { useState } from 'react'
import type { AnalysisResult } from '@/lib/types'
import { Header } from '@/components/Header'
import { InputPanel } from '@/components/InputPanel'
import { ResultPanel } from '@/components/ResultPanel'
import { PasscodeModal } from '@/components/PasscodeModal'
import { useAuth } from '@/context/auth'
import { PORTFOLIO_URL } from '@/lib/config'
import { DisclaimerModal } from '@/components/DisclaimerModal'

export default function Home() {
  const { isUnlocked, getHeaders } = useAuth()

  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPasscode, setShowPasscode] = useState(false)
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [lastContent, setLastContent] = useState('')

  async function handleAnalyze(content: string) {
    if (!isUnlocked) { setShowPasscode(true); return }
    setLastContent(content)
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getHeaders() },
        body: JSON.stringify({ content }),
      })
      const data = await res.json()
      if (res.status === 401) { setShowPasscode(true) }
      else if (!res.ok) { setError(data.error ?? 'Analysis failed. Please try again.') }
      else { setResult(data) }
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-app)' }}>
      <Header onShowPasscode={() => setShowPasscode(true)} onLock={() => { setResult(null); setError(null) }} />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-8 lg:py-12">
        {!result ? (
          <InputPanel
            onAnalyze={handleAnalyze}
            loading={loading}
            error={error}
            onNeedAuth={() => setShowPasscode(true)}
          />
        ) : (
          <ResultPanel
            result={result}
            onBack={() => { setResult(null); setError(null) }}
            onReanalyze={() => handleAnalyze(lastContent)}
            loading={loading}
          />
        )}
      </main>

      <footer className="border-t py-5" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'var(--text-dimmer)' }}>
            Built by{' '}
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="text-[#8B5CF6] hover:opacity-80 transition-opacity">
              Atul Sharma
            </a>
            {' '}· QA Automation Architect · Not a hiring decision tool · Any role · Any domain
          </p>
          <p className="text-xs" style={{ color: 'var(--text-dimmer)' }}>
            Powered by Claude AI · Open source on GitHub ·{' '}
            <button onClick={() => setShowDisclaimer(true)} className="underline hover:opacity-80 transition-opacity" style={{ color: 'var(--text-dimmer)' }}>
              Disclaimer & Privacy
            </button>
          </p>
        </div>
      </footer>

      {showPasscode && (
        <PasscodeModal
          onClose={() => setShowPasscode(false)}
          onUnlocked={() => lastContent && handleAnalyze(lastContent)}
        />
      )}
      {showDisclaimer && <DisclaimerModal onClose={() => setShowDisclaimer(false)} />}
    </div>
  )
}
