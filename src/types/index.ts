// ─── AI types ────────────────────────────────────────────────────────────────
export interface AIChatMessage {
  role: 'user' | 'assistant';
  content: string | AIContentBlock[];
}

export interface AIContentBlock {
  type: 'text' | 'file';
  text?: string;
  puter_path?: string;
}

export interface AIResponse {
  message: {
    content: string | Array<{ text: string }>;
  };
}

// ─── App state types ─────────────────────────────────────────────────────────
export type AppScreen = 'upload' | 'loading' | 'results' | 'retry';

export type ExperienceLevel = 'Fresher' | 'Junior' | 'Mid' | 'Senior';

export type ResultTab =
  | 'overview'
  | 'skills'
  | 'suggestions'
  | 'interview'
  | 'jd match'
  | 'roast'
  | 'learning'
  | 'scenario'
  | 'profile';

// ─── Analysis options ─────────────────────────────────────────────────────────
export interface AnalysisOptions {
  wantJD: boolean;
  wantRoast: boolean;
  wantRewrite: boolean;
  wantInterview: boolean;
}

// ─── Form data ────────────────────────────────────────────────────────────────
export interface JobTargetForm {
  company: string;
  jobTitle: string;
  jd: string;
}

// ─── Sub-types ────────────────────────────────────────────────────────────────
export interface StrengthWeakness {
  tip: string;
  explanation: string;
}

export interface Suggestion {
  category: string;
  icon: string;
  tip: string;
}

export interface InterviewQuestions {
  technical: string[];
  role_based?: string[];
  roleBased?: string[];
  project: string[];
  scenario?: string[];
  // Legacy field kept optional for backward compatibility with older AI responses
  hr?: string[];
}

export interface SkillResource {
  skill: string;
  course: string;
  platform: string;
  url: string;
  cert?: string | null;
}

// ─── Analysis result ─────────────────────────────────────────────────────────
export interface AnalysisResult {
  overall_score: number;
  ats_score: number;
  readability_score: number;
  impact_score: number;
  technical_depth: number;
  experience_level: string;

  // Candidate Profile
  candidate_name?: string;
  education?: string;
  work_experience?: string;
  projects_count?: number;
  certifications?: string[];

  summary: string;
  recruiter_impression?: string;

  strengths: StrengthWeakness[];
  weaknesses: StrengthWeakness[];

  skills_found: string[];
  missing_keywords: string[];
  top_roles: string[];
  salary_range?: string;
  learning_roadmap?: string[];

  suggestions: Suggestion[];

  roast_feedback?: string[];
  rewritten_bullets?: string[];

  interview_questions?: InterviewQuestions;

  jd_match_percent?: number;
  jd_missing_skills?: string[];

  _placeholder?: null;
}

// ─── Meta passed alongside results ───────────────────────────────────────────
export interface AnalysisMeta {
  fileName: string;
  company: string;
  jobTitle: string;
  wantRoast: boolean;
  wantJD: boolean;
}

// ─── Toast ────────────────────────────────────────────────────────────────────
export type ToastVariant = 'default' | 'success' | 'error';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

// ─── Loading step ─────────────────────────────────────────────────────────────
export interface LoadingStep {
  label: string;
  status: 'pending' | 'active' | 'done';
}