import type { LoadingStep } from '@/types';

export const ACCEPTED_FILE_TYPES = '.pdf,.docx,.txt';

export const LOADING_STEPS: Omit<LoadingStep, 'status'>[] = [
  { label: 'Uploading file to Puter cloud...' },
  { label: 'Extracting content & context...' },
  { label: 'Running Claude AI analysis...' },
  { label: 'Scoring & generating insights...' },
  { label: 'Building your report...' },
];

export const STATS = [
  { num: '100%', label: 'Free forever' },
  { num: '∞', label: 'Unlimited scans' },
  { num: '10+', label: 'Insights per resume' },
] as const;

export const ROAST_EMOJIS = ['💀', '🤡', '😬'] as const;

export const MINI_SCORE_FIELDS = [
  { label: 'ATS', key: 'ats_score' as const, color: '#2D6A4F' },
  { label: 'Readability', key: 'readability_score' as const, color: '#5C4B8A' },
  { label: 'Impact', key: 'impact_score' as const, color: '#C45C1A' },
  { label: 'Tech Depth', key: 'technical_depth' as const, color: '#9A7B2E' },
] as const;

export const IQ_BADGE_CLASSES = {
  technical: 'bg-[var(--accent-light)] text-[var(--accent)]',
  hr: 'bg-[var(--accent2-light)] text-[var(--accent2)]',
  project: 'bg-[var(--warn-light)] text-[var(--warn)]',
} as const;

export const IQ_BADGE_LABELS = {
  technical: 'TECH',
  hr: 'HR',
  project: 'PROJECT',
} as const;

export const EXPERIENCE_BADGE_COLOR: Record<string, string> = {
  Fresher: 'warn',
  Junior: 'green',
  Mid: 'purple',
  Senior: 'purple',
};