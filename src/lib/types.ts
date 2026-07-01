export type InputMode = 'resume' | 'text'

export type AttachmentType = 'pdf' | 'docx' | 'excel' | 'csv' | 'image' | 'txt'

export interface SkillScore {
  category: string
  score: number       // 0–10
  evidence: string[]
  gaps: string[]
}

export interface ToolCategory {
  label: string
  items: string[]
}

export interface AnalysisResult {
  candidateName: string
  currentRole: string
  detectedDomain: string          // e.g. "Software Engineering", "Data Science", "Product Management"
  yearsExperience: number | null
  overallScore: number            // 0–10
  overallGrade: 'A' | 'B' | 'C' | 'D' | 'F'
  hiringSignal: 'Strong Yes' | 'Yes' | 'Maybe' | 'No'
  hiringSignalReason: string

  skillScores: SkillScore[]       // 6–8 AI-determined dimensions for this role/domain

  toolCategories: ToolCategory[]  // up to 6 AI-determined categories (tools, languages, platforms, etc.)

  strengths: string[]
  weaknesses: string[]
  redFlags: string[]
  standoutFactors: string[]

  suggestedQuestions: string[]

  executiveSummary: string
}

export interface Attachment {
  id: string
  name: string
  size: number
  extractedText: string
}
