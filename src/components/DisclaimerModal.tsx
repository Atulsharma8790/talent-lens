'use client'

import { X, ShieldCheck, AlertTriangle, Info, Cpu, Users } from 'lucide-react'

interface Props {
  onClose: () => void
}

const sections = [
  {
    icon: <ShieldCheck size={16} className="text-emerald-400" />,
    title: 'No Data Storage or Retention',
    body: `This tool does not store, log, cache, or persist any data you submit — including resumes, candidate profiles, names, contact details, or any personal information. All processing is stateless and in-memory. Once your browser session ends, nothing is retained on any server operated by this tool. Each analysis session is entirely independent.`,
  },
  {
    icon: <Cpu size={16} className="text-[#8B5CF6]" />,
    title: 'Third-Party AI Processing (Anthropic Claude)',
    body: `Candidate profile content is transmitted to Anthropic's Claude API over an encrypted HTTPS connection for analysis. Anthropic's own privacy policy and data processing terms govern that transmission. This tool has no control over how Anthropic processes API requests. Do not submit regulated personal data (GDPR-regulated, HIPAA-covered, or legally protected) through this tool without reviewing Anthropic's data processing agreements.`,
  },
  {
    icon: <Users size={16} className="text-amber-400" />,
    title: 'Not a Hiring Decision Tool',
    body: `The output of this tool is a structured evaluation lens for QA skill assessment purposes only. It is explicitly NOT a hiring recommendation, employment decision, background check, or substitute for human judgement. The scores, grades, and signals generated are AI interpretations of provided text — they may be incomplete, biased, or incorrect. All hiring decisions must be made by qualified humans following applicable employment law and fair hiring practices.`,
  },
  {
    icon: <AlertTriangle size={16} className="text-red-400" />,
    title: 'AI Accuracy & Bias Limitations',
    body: `AI models can produce errors, hallucinations, and may reflect biases present in training data. Skill scores and evaluations are based solely on what the candidate chose to include in their resume — they do not reflect the candidate's full abilities. Do not use this tool's outputs to disadvantage, discriminate against, or make final assessments about any individual. The developer does not warrant the accuracy, completeness, or fairness of AI-generated evaluations.`,
  },
  {
    icon: <ShieldCheck size={16} className="text-emerald-400" />,
    title: 'Personal Data & GDPR / Privacy Law Responsibility',
    body: `If you upload resumes or profiles of real individuals, you are responsible for ensuring you have the legal right to process that personal data. This includes obtaining consent where required under GDPR, CCPA, or other applicable privacy regulations. The tool developer is not a data controller or processor under GDPR for data submitted through this interface — you are.`,
  },
  {
    icon: <Info size={16} className="text-[#06B6D4]" />,
    title: 'Proof-of-Concept — Self-Developed Tool',
    body: `This is a personal proof-of-concept project independently built and maintained by Atul Sharma, QA Automation Architect. It is provided free of charge for demonstration, portfolio showcase, and educational purposes. It is not a commercially licensed HR software product. No SLA, data security certification (SOC 2, ISO 27001, etc.), uptime guarantee, or formal support is provided.`,
  },
  {
    icon: <AlertTriangle size={16} className="text-orange-400" />,
    title: 'No Liability',
    body: `This tool is provided "as is" without any warranty, express or implied. The developer shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from the use of this tool, including but not limited to wrong candidate assessments, missed talent, discriminatory outcomes, data breaches, or decisions made in reliance on AI outputs. Use entirely at your own risk.`,
  },
]

export function DisclaimerModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 overflow-y-auto">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-2xl shadow-2xl animate-fade-in mb-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b sticky top-0 rounded-t-2xl" style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-card)' }}>
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#8B5CF6]" />
            <h2 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Disclaimer, Privacy & Usage Notice</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg transition-colors hover:bg-white/[0.07]" style={{ color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        {/* Intro */}
        <div className="px-6 pt-5 pb-2">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Please read this notice before using the{' '}
            <strong style={{ color: 'var(--text-primary)' }}>AI Candidate Profile Analyzer</strong>.
            By using this tool you acknowledge that you have read, understood, and accept the terms below.
          </p>
        </div>

        {/* Sections */}
        <div className="px-6 pb-6 space-y-4 mt-3">
          {sections.map(s => (
            <div key={s.title} className="rounded-xl p-4" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
              <div className="flex items-center gap-2 mb-2">
                {s.icon}
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{s.title}</h3>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{s.body}</p>
            </div>
          ))}

          {/* Summary box */}
          <div className="rounded-xl p-4 border" style={{ background: 'rgba(139,92,246,0.07)', borderColor: 'rgba(139,92,246,0.2)' }}>
            <p className="text-xs font-medium text-[#C4B5FD] mb-1">In plain English:</p>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              This is a personal side project / POC. Your data never touches a database. The AI might be wrong. This doesn&apos;t replace proper HR processes or human judgement. You&apos;re responsible for how you use it. The developer is not liable for anything that goes wrong.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t rounded-b-2xl flex items-center justify-between gap-4" style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-elevated)' }}>
          <p className="text-xs" style={{ color: 'var(--text-dimmer)' }}>
            Built by Atul Sharma · QA Automation Architect · POC / Demo Project
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-white text-sm font-medium transition-all"
            style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  )
}
