import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';

interface SkillsTabProps {
  data: AnalysisResult;
}

// Heuristic categories based on common skill keywords
const CATEGORY_RULES: { name: string; color: string; bg: string; border: string; keywords: RegExp }[] = [
  {
    name: 'Languages',
    color: '#2D6A4F',
    bg: 'var(--accent-light)',
    border: 'var(--accent)',
    keywords: /\b(python|javascript|typescript|java|c\+\+|c#|ruby|go|rust|swift|kotlin|php|scala|r\b|perl|bash|shell|sql)\b/i,
  },
  {
    name: 'Frameworks & Libraries',
    color: '#5C4B8A',
    bg: 'var(--accent2-light)',
    border: 'var(--accent2)',
    keywords: /\b(react|vue|angular|next\.?js|nuxt|svelte|express|django|flask|fastapi|spring|rails|laravel|tailwind|graphql|redux|zustand)\b/i,
  },
  {
    name: 'Cloud & DevOps',
    color: '#1A6B8A',
    bg: '#E8F4F8',
    border: '#1A6B8A',
    keywords: /\b(aws|azure|gcp|docker|kubernetes|ci\/cd|jenkins|terraform|ansible|linux|nginx|devops|cloud|s3|lambda|ec2)\b/i,
  },
  {
    name: 'Data & AI',
    color: '#9A7B2E',
    bg: 'var(--warn-light)',
    border: 'var(--gold)',
    keywords: /\b(machine learning|deep learning|nlp|tensorflow|pytorch|pandas|numpy|scikit|spark|hadoop|tableau|power bi|sql|nosql|mongodb|postgresql|mysql|redis|ai|llm|data)\b/i,
  },
  {
    name: 'Tools & Other',
    color: '#6B6B6B',
    bg: 'var(--bg2)',
    border: 'var(--border)',
    keywords: /.*/, // catch-all
  },
];

function categorizeSkills(skills: string[]) {
  const buckets: Record<string, string[]> = {};
  const assigned = new Set<string>();

  for (const cat of CATEGORY_RULES.slice(0, -1)) {
    buckets[cat.name] = [];
    for (const skill of skills) {
      if (!assigned.has(skill) && cat.keywords.test(skill)) {
        buckets[cat.name].push(skill);
        assigned.add(skill);
      }
    }
  }

  // Catch-all for "Tools & Other"
  const catchAll = CATEGORY_RULES[CATEGORY_RULES.length - 1];
  buckets[catchAll.name] = skills.filter((s) => !assigned.has(s));

  // Remove empty buckets
  return Object.entries(buckets)
    .filter(([, v]) => v.length > 0)
    .map(([name, items]) => ({
      ...CATEGORY_RULES.find((c) => c.name === name)!,
      items,
    }));
}

// Heat intensity based on skill "importance" (length as proxy, or just index)
function heatOpacity(index: number, total: number): number {
  // Earlier = more prominent = higher opacity
  const normalized = 1 - index / Math.max(total, 1);
  return 0.35 + normalized * 0.65;
}

function HeatChip({
  label,
  color,
  bg,
  border,
  opacity,
  delay,
}: {
  label: string;
  color: string;
  bg: string;
  border: string;
  opacity: number;
  delay: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      title={label}
      className="inline-flex items-center px-[10px] py-[5px] rounded-md text-[12px] font-semibold border cursor-default select-none transition-transform hover:scale-105"
      style={{
        backgroundColor: bg,
        color,
        borderColor: border,
        opacity,
      }}
    >
      {label}
    </motion.span>
  );
}

function MissingChip({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="inline-flex items-center px-3 py-[5px] rounded-full text-[12px] font-medium border border-dashed border-[var(--warn)] bg-[var(--warn-light)] text-[var(--warn)] cursor-default"
    >
      {label}
    </motion.span>
  );
}

export function SkillsTab({ data }: SkillsTabProps) {
  const found = data.skills_found ?? [];
  const missing = data.missing_keywords ?? [];
  const categories = categorizeSkills(found);

  const total = found.length + missing.length;
  const readinessPct = total > 0 ? Math.round((found.length / total) * 100) : 0;

  return (
    <div>
      {/* ── Skill Gap Analysis ── */}
      <Card className="mb-4">
        <SectionTitle dotColor="var(--accent2)">Skill Gap Analysis</SectionTitle>
        <div className="flex flex-col gap-4">
          {/* Readiness bar */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12px] font-semibold text-[var(--text2)]">Skill Readiness</span>
              <span className="text-[13px] font-bold" style={{ color: readinessPct >= 70 ? 'var(--accent)' : 'var(--warn)' }}>
                {readinessPct}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-[var(--bg2)] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: readinessPct >= 70 ? 'var(--accent)' : 'var(--warn)' }}
                initial={{ width: 0 }}
                animate={{ width: `${readinessPct}%` }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Available Skills */}
            <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-light)] p-3">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent)] mb-2">
                ✅ Available Skills ({found.length})
              </div>
              <div className="flex flex-wrap gap-[5px]">
                {found.length === 0 ? (
                  <span className="text-[12px] text-[var(--text3)]">None detected</span>
                ) : (
                  found.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.02, duration: 0.25 }}
                      className="px-2 py-[3px] rounded-md text-[11px] font-medium bg-white border border-[var(--accent)] text-[var(--accent)]"
                    >
                      {s}
                    </motion.span>
                  ))
                )}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="rounded-lg border border-[var(--warn)] bg-[var(--warn-light)] p-3">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--warn)] mb-2">
                ❌ Missing Skills ({missing.length})
              </div>
              <div className="flex flex-wrap gap-[5px]">
                {missing.length === 0 ? (
                  <span className="text-[12px] text-[var(--text3)]">None — great coverage!</span>
                ) : (
                  missing.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.02, duration: 0.25 }}
                      className="px-2 py-[3px] rounded-md text-[11px] font-medium bg-white border border-dashed border-[var(--warn)] text-[var(--warn)]"
                    >
                      {s}
                    </motion.span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="mb-4">
        <SectionTitle dotColor="var(--accent)">
          Skills Detected ({found.length})
        </SectionTitle>

        {found.length === 0 ? (
          <p className="text-[13px] text-[var(--text3)]">No skills detected.</p>
        ) : (
          <div className="flex flex-col gap-5">
            {categories.map((cat, ci) => (
              <div key={cat.name}>
                {/* Category header */}
                <div
                  className="text-[10px] font-bold uppercase tracking-[0.1em] mb-2 flex items-center gap-2"
                  style={{ color: cat.color }}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  {cat.name}
                  <span
                    className="ml-1 text-[10px] font-normal opacity-60"
                    style={{ color: cat.color }}
                  >
                    ({cat.items.length})
                  </span>
                </div>
                {/* Heatmap grid */}
                <div className="flex flex-wrap gap-[6px]">
                  {cat.items.map((skill, si) => (
                    <HeatChip
                      key={skill}
                      label={skill}
                      color={cat.color}
                      bg={cat.bg}
                      border={cat.border}
                      opacity={heatOpacity(si, cat.items.length)}
                      delay={ci * 0.05 + si * 0.025}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <SectionTitle dotColor="var(--warn)">
          Missing Keywords — Add These to Boost ATS
        </SectionTitle>
        <p className="text-[12px] text-[var(--text3)] mb-[14px]">
          These keywords are likely expected for your target role but are absent from your resume.
        </p>
        <div className="flex flex-wrap gap-2">
          {missing.map((k, i) => (
            <MissingChip key={k} label={k} delay={i * 0.04} />
          ))}
          {missing.length === 0 && (
            <p className="text-[13px] text-[var(--text3)]">No missing keywords detected.</p>
          )}
        </div>
      </Card>
    </div>
  );
}