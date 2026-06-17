import type { AnalysisOptions, JobTargetForm } from '@/types';

const AI_MODEL = import.meta.env.VITE_AI_MODEL ?? 'claude-sonnet-4-5';

export function buildAnalysisPrompt(
  form: JobTargetForm,
  options: AnalysisOptions
): string {
  const { company, jobTitle, jd } = form;
  const { wantJD, wantRoast, wantRewrite, wantInterview } = options;

  const jdSection =
    jd && wantJD
      ? `\n\nJOB DESCRIPTION:\nCompany: ${company || 'N/A'}\nRole: ${jobTitle || 'N/A'}\n${jd}`
      : '';

  const extras: string[] = [];

  if (wantRoast) {
    extras.push(
      `"roast_feedback": ["<funny brutal roast 1>", "<funny brutal roast 2>", "<funny brutal roast 3>"]`
    );
  }
  if (wantRewrite) {
    extras.push(
      `"rewritten_bullets": ["<stronger rewrite of weakest bullet>", "<stronger rewrite 2>", "<stronger rewrite 3>"]`
    );
  }
  if (wantInterview) {
    extras.push(
      `"interview_questions": {
    "technical": ["<q1>","<q2>","<q3>","<q4>","<q5>","<q6>","<q7>","<q8>","<q9>","<q10>"],
    "role_based": ["<role-specific q1>","<role-specific q2>","<role-specific q3>","<role-specific q4>","<role-specific q5>"],
    "project": ["<q1>","<q2>","<q3>","<q4>","<q5>"],
    "scenario": ["<situational q1>","<situational q2>","<situational q3>","<situational q4>","<situational q5>"]
  }`
    );
  }
  if (jd && wantJD) {
    extras.push(
      `"jd_match_percent": <0-100>, "jd_missing_skills": ["<skill1>","<skill2>","<skill3>"]`
    );
  }

  const extrasBlock =
    extras.length > 0 ? extras.join(',\n  ') + ',\n  ' : '';

  return `You are an expert ATS resume analyser and career coach for students. Analyse this resume carefully and return ONLY valid JSON.${jdSection}

Return this JSON object (no markdown, no explanation):
{
  "overall_score": <0-100>,
  "ats_score": <0-100>,
  "readability_score": <0-100>,
  "impact_score": <0-100>,
  "technical_depth": <0-100>,
  "experience_level": "<Fresher|Junior|Mid|Senior>",
  "candidate_name": "<full name extracted from resume or null>",
  "education": "<degree, institution, year — e.g. B.Tech CSE, Anna University, 2025>",
  "work_experience": "<e.g. 0 years (Fresher) or 2 years at XYZ Corp>",
  "projects_count": <number of projects listed>,
  "certifications": ["<cert1>","<cert2>"],
  "summary": "<2-3 sentence expert evaluation>",
  "recruiter_impression": "<one punchy sentence: what recruiter thinks in first 6 seconds>",
  "strengths": [
    { "tip": "<strength title>", "explanation": "<detail>" },
    { "tip": "<s2>", "explanation": "<detail>" },
    { "tip": "<s3>", "explanation": "<detail>" }
  ],
  "weaknesses": [
    { "tip": "<weakness title>", "explanation": "<detail>" },
    { "tip": "<w2>", "explanation": "<detail>" },
    { "tip": "<w3>", "explanation": "<detail>" }
  ],
  "skills_found": ["<skill1>","<skill2>","...up to 14"],
  "missing_keywords": ["<keyword1>","...up to 8"],
  "top_roles": ["<role1>","<role2>","<role3>"],
  "salary_range": "<e.g. ₹6-10 LPA>",
  "learning_roadmap": ["<step1>","<step2>","<step3>"],
  "suggestions": [
    { "category": "Action Verbs", "icon": "⚡", "tip": "<specific actionable advice>" },
    { "category": "Quantify Impact", "icon": "📊", "tip": "<specific advice with examples>" },
    { "category": "ATS Keywords", "icon": "🎯", "tip": "<list missing keywords to add>" },
    { "category": "Formatting", "icon": "✨", "tip": "<specific advice>" },
    { "category": "Weak Phrases", "icon": "🔥", "tip": "<list weak phrases found and stronger alternatives>" }
  ],
  ${extrasBlock}"_placeholder": null
}`;
}

/**
 * Builds a prompt to fetch per-skill learning resources.
 * Called lazily when the Learning tab is opened.
 */
export function buildLearningPrompt(missingSkills: string[], jobTitle: string): string {
  return `You are a career learning advisor. For each of the following missing skills for a "${jobTitle || 'tech'}" role, recommend one best course or resource.

Missing skills: ${missingSkills.join(', ')}

Return ONLY valid JSON (no markdown, no explanation):
{
  "resources": [
    {
      "skill": "<skill name>",
      "course": "<course or resource title>",
      "platform": "<Coursera|YouTube|Udemy|freeCodeCamp|edX|Google|LinkedIn|other>",
      "url": "<direct URL to the course or resource>",
      "cert": "<certification name if available, or null>"
    }
  ]
}

Rules:
- One resource per skill
- Prefer free resources where possible
- URL must be a real, working link
- cert field only if the platform offers a verifiable certificate`;
}

export { AI_MODEL };