'use client'

import { ArrowLeft, RefreshCw, Loader2, Copy, Check, AlertTriangle, Star, Lightbulb, TrendingUp, TrendingDown, MessageSquare, Briefcase } from 'lucide-react'
import { useState } from 'react'
import type { AnalysisResult } from '@/lib/types'
import { SkillRadar } from './SkillRadar'

const SIGNAL_COLORS: Record<AnalysisResult['hiringSignal'], { bg: string; text: string; border: string }> = {
  'Strong Yes': { bg: 'rgba(16,185,129,0.12)', text: '#10B981', border: 'rgba(16,185,129,0.3)' },
  'Yes':        { bg: 'rgba(99,102,241,0.12)',  text: '#818CF8', border: 'rgba(99,102,241,0.3)' },
  'Maybe':      { bg: 'rgba(245,158,11,0.12)',  text: '#F59E0B', border: 'rgba(245,158,11,0.3)' },
  'No':         { bg: 'rgba(239,68,68,0.12)',   text: '#EF4444', border: 'rgba(239,68,68,0.3)' },
}

const GRADE_COLORS: Record<AnalysisResult['overallGrade'], string> = {
  A: '#10B981', B: '#6366F1', C: '#F59E0B', D: '#F97316', F: '#EF4444',
}

// Rotating palette for tool category chips — keeps it visually rich regardless of domain
const TOOL_COLORS = ['#8B5CF6', '#06B6D4', '#F59E0B', '#10B981', '#6366F1', '#EC4899']

function ScoreBar({ score, color = '#8B5CF6' }: { score: number; color?: string }) {
  return (
    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-default)' }}>
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${(score / 10) * 100}%`, background: color }}
      />
    </div>
  )
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
      className="flex items-center gap-1 text-xs transition-colors"
      style={{ color: copied ? '#10B981' : 'var(--text-muted)' }}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

function TagList({ items, color }: { items: string[]; color: string }) {
  if (!items.length) return <span className="text-xs" style={{ color: 'var(--text-dimmer)' }}>None detected</span>
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map(item => (
        <span key={item} className="text-xs px-2 py-0.5 rounded-md font-medium" style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}>
          {item}
        </span>
      ))}
    </div>
  )
}

interface Props {
  result: AnalysisResult
  onBack: () => void
  onReanalyze: () => void
  loading: boolean
}

export function ResultPanel({ result, onBack, onReanalyze, loading }: Props) {
  const signal = SIGNAL_COLORS[result.hiringSignal]
  const gradeColor = GRADE_COLORS[result.overallGrade]

  const summary = `Candidate Analysis: ${result.candidateName}
Domain: ${result.detectedDomain}
Role: ${result.currentRole}
Overall Score: ${result.overallScore}/10 (Grade ${result.overallGrade})
Hiring Signal: ${result.hiringSignal}

${result.executiveSummary}

Strengths: ${result.strengths.join('; ')}
Gaps: ${result.weaknesses.join('; ')}
${result.redFlags.length ? `Red Flags: ${result.redFlags.join('; ')}` : ''}`

  return (
    <div className="max-w-[1080px] mx-auto">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-sm transition-colors" style={{ color: 'var(--text-muted)' }}>
          <ArrowLeft size={15} /> New candidate
        </button>
        <div className="flex items-center gap-2">
          <CopyButton text={summary} />
          <button
            onClick={onReanalyze}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-medium transition-all disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}
          >
            {loading ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
            Re-analyse
          </button>
        </div>
      </div>

      {/* Header card */}
      <div className="rounded-2xl p-6 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1">
            {/* Domain badge */}
            {result.detectedDomain && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium mb-3"
                style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', color: '#C4B5FD' }}>
                <Briefcase size={11} />
                {result.detectedDomain}
              </div>
            )}
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{result.candidateName}</h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {result.currentRole}
              {result.yearsExperience !== null && ` · ${result.yearsExperience} yrs experience`}
            </p>
            <p className="text-sm mt-3 leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {result.executiveSummary}
            </p>
          </div>

          {/* Scores */}
          <div className="flex gap-4 flex-shrink-0">
            <div className="text-center rounded-2xl px-5 py-4" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)' }}>
              <div className="text-4xl font-black" style={{ color: gradeColor }}>{result.overallGrade}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-dimmer)' }}>{result.overallScore}/10</div>
            </div>

            <div className="text-center rounded-2xl px-5 py-4" style={{ background: signal.bg, border: `1px solid ${signal.border}` }}>
              <div className="text-sm font-bold whitespace-nowrap" style={{ color: signal.text }}>{result.hiringSignal}</div>
              <div className="text-xs mt-1 max-w-[120px] leading-tight" style={{ color: signal.text, opacity: 0.8 }}>
                {result.hiringSignalReason.slice(0, 80)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skill scores + radar */}
      <div className="grid lg:grid-cols-[1fr_380px] gap-6 mb-6">
        <div className="rounded-2xl p-6 space-y-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
          <h3 className="font-bold text-base mb-4" style={{ color: 'var(--text-primary)' }}>Skill Breakdown</h3>
          {result.skillScores.map(skill => (
            <div key={skill.category}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{skill.category}</span>
                <span className="text-sm font-bold" style={{ color: skill.score >= 7 ? '#10B981' : skill.score >= 5 ? '#F59E0B' : '#EF4444' }}>
                  {skill.score}/10
                </span>
              </div>
              <ScoreBar score={skill.score} color={skill.score >= 7 ? '#10B981' : skill.score >= 5 ? '#F59E0B' : '#EF4444'} />
              {skill.evidence.length > 0 && (
                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--text-dimmer)' }}>
                  ✓ {skill.evidence.slice(0, 2).join(' · ')}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-6 flex flex-col" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
          <h3 className="font-bold text-base mb-4" style={{ color: 'var(--text-primary)' }}>Skills Radar</h3>
          <div className="flex-1 flex items-center justify-center min-h-[260px]">
            <SkillRadar skillScores={result.skillScores} />
          </div>
        </div>
      </div>

      {/* Dynamic tool categories */}
      {result.toolCategories?.length > 0 && (
        <div className={`grid gap-4 mb-6 ${result.toolCategories.length <= 3 ? 'sm:grid-cols-3' : result.toolCategories.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {result.toolCategories.map((cat, i) => (
            <div key={cat.label} className="rounded-xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-dimmer)' }}>{cat.label}</p>
              <TagList items={cat.items} color={TOOL_COLORS[i % TOOL_COLORS.length]} />
            </div>
          ))}
        </div>
      )}

      {/* Findings */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={15} className="text-emerald-400" />
            <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Strengths</h3>
          </div>
          <ul className="space-y-2">
            {result.strengths.map((s, i) => (
              <li key={i} className="flex gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <Star size={12} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
          <div className="flex items-center gap-2 mb-3">
            <TrendingDown size={15} className="text-amber-400" />
            <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Gaps / Weaknesses</h3>
          </div>
          <ul className="space-y-2">
            {result.weaknesses.map((w, i) => (
              <li key={i} className="flex gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <span className="text-amber-400 flex-shrink-0 mt-0.5">○</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Red flags + standout */}
      {(result.redFlags.length > 0 || result.standoutFactors.length > 0) && (
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {result.redFlags.length > 0 && (
            <div className="rounded-2xl p-5" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={15} className="text-red-400" />
                <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Red Flags</h3>
              </div>
              <ul className="space-y-2">
                {result.redFlags.map((f, i) => (
                  <li key={i} className="flex gap-2 text-sm text-red-300">
                    <span className="flex-shrink-0">⚠</span>{f}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {result.standoutFactors.length > 0 && (
            <div className="rounded-2xl p-5" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb size={15} className="text-[#A5B4FC]" />
                <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>Standout Factors</h3>
              </div>
              <ul className="space-y-2">
                {result.standoutFactors.map((f, i) => (
                  <li key={i} className="flex gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span className="text-[#A5B4FC] flex-shrink-0">★</span>{f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Interview questions */}
      <div className="rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MessageSquare size={15} className="text-[#06B6D4]" />
            <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Suggested Interview Questions</h3>
          </div>
          <CopyButton text={result.suggestedQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n')} />
        </div>
        <ol className="space-y-3">
          {result.suggestedQuestions.map((q, i) => (
            <li key={i} className="flex gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <span className="font-bold text-[#06B6D4] flex-shrink-0 w-5">{i + 1}.</span>
              {q}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
