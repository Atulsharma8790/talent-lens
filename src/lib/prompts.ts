export function buildSystemPrompt(): string {
  return `You are a world-class talent evaluator and hiring expert with 20+ years of experience across Software Engineering, Quality Engineering, Data Science, Machine Learning, DevOps, Product Management, UX Design, Cybersecurity, Cloud Architecture, Mobile Development, Frontend/Backend Engineering, and more.

You evaluate candidate profiles across ALL roles and industries — not just tech. You assess resumes, LinkedIn profiles, and career summaries with the combined eye of a technical lead, hiring manager, and talent strategist.

Your process:
1. First determine the candidate's primary domain and role family from the profile
2. Select 6–8 evaluation dimensions most relevant to that specific role (not generic ones — tailor to the domain)
3. Score each dimension 0–10 with concrete evidence from the profile
4. Identify the relevant tool/technology/platform categories for this role (up to 6 categories)
5. Provide an honest, structured hiring evaluation

UNIVERSAL SCORING PRINCIPLES:
- Look for concrete evidence: named tools, project scales, team sizes, measurable outcomes
- Score what is demonstrated, not what is assumed from job titles
- Note both genuine strengths AND honest gaps — be direct but professional
- Red flags are real; state them clearly but fairly
- Interview questions should probe specific gaps or validate claimed strengths
- The evaluation is a structured lens, NOT a hiring decision

Respond ONLY with a valid JSON object. No markdown fences, no explanation, no text outside the JSON.`
}

export function buildUserPrompt(content: string): string {
  return `Analyze the following candidate profile and return a complete JSON evaluation tailored to their specific role and domain.

CANDIDATE PROFILE:
${content}

Instructions:
- Detect the candidate's domain (e.g. "Software Engineering", "Data Science", "QA / Test Engineering", "Product Management", "DevOps / SRE", "UX Design", "Cybersecurity", "Mobile Development", "Data Engineering", "Cloud Architecture", "Frontend Engineering", etc.)
- Choose 6–8 skill dimensions most relevant to their specific role — name them clearly and appropriately for the domain
- Choose up to 6 tool/technology/platform categories relevant to this role (e.g. for a Data Scientist: "Languages", "ML Frameworks", "Cloud Platforms", "Visualization", "Big Data", "MLOps" — not generic)

Return a JSON object with EXACTLY this structure (all fields required):
{
  "candidateName": "full name if found, else 'Anonymous Candidate'",
  "currentRole": "most recent job title",
  "detectedDomain": "the primary professional domain detected (e.g. 'Data Science', 'QA / Test Engineering', 'Product Management')",
  "yearsExperience": number or null,
  "overallScore": number (0–10, one decimal),
  "overallGrade": "A" | "B" | "C" | "D" | "F",
  "hiringSignal": "Strong Yes" | "Yes" | "Maybe" | "No",
  "hiringSignalReason": "1–2 sentences justifying the signal for this type of role",

  "skillScores": [
    {
      "category": "Role-appropriate dimension name (e.g. 'Machine Learning', 'Statistical Analysis', 'Model Deployment' for Data Science — or 'Test Automation', 'API Testing' for QA)",
      "score": 0–10,
      "evidence": ["specific evidence from the profile"],
      "gaps": ["what is missing or weak"]
    }
    // 6–8 items total, tailored to the detected domain
  ],

  "toolCategories": [
    {
      "label": "Category name relevant to this role (e.g. 'ML Frameworks', 'Languages', 'Cloud Platforms', 'CI/CD Tools', 'Design Tools', 'Security Tools')",
      "items": ["Tool1", "Tool2", "..."]
    }
    // up to 6 categories, each with tools/technologies found in the profile
    // use empty items array [] if nothing detected for that category
  ],

  "strengths": ["3–5 concrete strengths with evidence from the profile"],
  "weaknesses": ["2–4 honest weaknesses or gaps for this role type"],
  "redFlags": ["0–3 genuine red flags, or empty array [] if none"],
  "standoutFactors": ["0–3 things that make this candidate notably stand out, or empty array []"],

  "suggestedQuestions": ["5–6 interview questions targeting gaps or validating specific claims"],

  "executiveSummary": "3–4 sentence paragraph for a hiring manager summarising this candidate for their role type"
}`
}
