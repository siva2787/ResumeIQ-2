import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format bytes to human-readable string. */
export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/** Clamp number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Compute SVG ring stroke offset from score (0-100) and radius. */
export function scoreToRingOffset(score: number, radius = 46): number {
  const circ = 2 * Math.PI * radius;
  return circ - (score / 100) * circ;
}

/** Return colour token string based on a 0-100 score. */
export function scoreColor(score: number): string {
  if (score >= 75) return '#2D6A4F';
  if (score >= 50) return '#9A7B2E';
  return '#B8354B';
}

/** Return colour for JD match percentage. */
export function jdMatchColor(pct: number): string {
  if (pct >= 70) return 'var(--accent)';
  if (pct >= 45) return 'var(--gold)';
  return 'var(--red)';
}

/** Return label for JD match percentage. */
export function jdMatchLabel(pct: number): string {
  if (pct >= 70) return 'Strong match — great alignment with this role';
  if (pct >= 45) return 'Moderate match — a few gaps to address';
  return 'Low match — significant gaps to bridge';
}

/** Parse raw AI text into AnalysisResult JSON. */
export function parseAIResponse(raw: string): unknown {
  const clean = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

/** Generate a unique ID (for toasts etc.). */
export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

/** Sleep helper. */
export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}