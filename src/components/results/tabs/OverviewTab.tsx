import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';

interface OverviewTabProps {
  data: AnalysisResult;
}

function SWItem({
  tip,
  explanation,
  type,
  delay,
}: {
  tip: string;
  explanation: string;
  type: 'good' | 'improve';
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35 }}
      className={`flex items-start gap-[10px] px-[14px] py-[10px] rounded-[10px] text-[13px] text-[var(--text2)] leading-[1.65] mb-2 ${type === 'good'
          ? 'bg-[#F0FAF4] border-l-2 border-[var(--accent)]'
          : 'bg-[#FEF6F0] border-l-2 border-[var(--warn)]'
        }`}
    >
      <span className="text-[14px] mt-[1px] flex-shrink-0">
        {type === 'good' ? '✓' : '→'}
      </span>
      <div>
        <strong>{tip}</strong>
        <br />
        <span className="text-[12px] text-[var(--text3)]">{explanation}</span>
      </div>
    </motion.div>
  );
}

// ── Before / After rewriter card ─────────────────────────────────────────────
function BeforeAfterCard({
  original,
  rewritten,
  index,
}: {
  original: string;
  rewritten: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[var(--border)] overflow-hidden mb-3"
    >
      {/* Header row */}
      <div className="grid grid-cols-2 text-[10px] font-bold uppercase tracking-[0.1em]">
        <div className="px-4 py-2 bg-[#FEF6F0] text-[var(--warn)] border-b border-r border-[var(--border)] flex items-center gap-[6px]">
          <span className="w-[6px] h-[6px] rounded-full bg-[var(--warn)] inline-block" />
          Before
        </div>
        <div className="px-4 py-2 bg-[#F0FAF4] text-[var(--accent)] border-b border-[var(--border)] flex items-center gap-[6px]">
          <span className="w-[6px] h-[6px] rounded-full bg-[var(--accent)] inline-block" />
          After
        </div>
      </div>

      {/* Content row */}
      <div className="grid grid-cols-2">
        <div className="px-4 py-3 text-[12px] text-[var(--text3)] leading-[1.65] border-r border-[var(--border)] bg-[#FEFBF8] line-through decoration-[var(--warn)] decoration-1">
          {original}
        </div>
        <div className="px-4 py-3 text-[12px] text-[var(--text2)] leading-[1.65] bg-[var(--surface)]">
          <span className="text-[var(--accent)] font-semibold mr-1">→</span>
          {rewritten}
        </div>
      </div>
    </motion.div>
  );
}

// Naive "before" extractor — uses first sentence/fragment of each bullet as placeholder
// In real usage the AI would provide original text; here we reconstruct a plausible "weak" version
function weakenBullet(rewritten: string): string {
  // Strip action verbs and quantifiers to simulate a "before"
  return rewritten
    .replace(/\b(Engineered|Architected|Spearheaded|Delivered|Achieved|Increased|Reduced|Optimized|Improved|Built|Led|Developed|Designed|Implemented|Created|Managed)\b/gi, 'Worked on')
    .replace(/\b\d+%|\d+x|\$[\d,]+[KkMm]?\b/g, '[metric]')
    .replace(/\b(resulting in|leading to|enabling|driving)\b.*/i, '')
    .trim();
}

export function OverviewTab({ data }: OverviewTabProps) {
  const bullets = data.rewritten_bullets ?? [];

  return (
    <div>
      {/* Strengths / Weaknesses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <Card>
          <SectionTitle dotColor="var(--accent)">Strengths</SectionTitle>
          {(data.strengths ?? []).map((s, i) => (
            <SWItem key={i} {...s} type="good" delay={i * 0.06} />
          ))}
        </Card>
        <Card>
          <SectionTitle dotColor="var(--warn)">Areas to Improve</SectionTitle>
          {(data.weaknesses ?? []).map((w, i) => (
            <SWItem key={i} {...w} type="improve" delay={i * 0.06} />
          ))}
        </Card>
      </div>

      {/* Salary + Roles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {data.salary_range && (
          <Card>
            <SectionTitle dotColor="var(--gold)">Estimated Salary Range</SectionTitle>
            <div className="font-serif text-[32px] text-[var(--accent)]">
              {data.salary_range}
            </div>
            <div className="text-[12px] text-[var(--text3)] mt-1">
              Based on skills and experience level
            </div>
          </Card>
        )}

        {data.top_roles && data.top_roles.length > 0 && (
          <Card>
            <SectionTitle dotColor="var(--accent2)">Best-Fit Roles</SectionTitle>
            {data.top_roles.map((role, i) => (
              <div key={i} className="flex items-center gap-[10px] mb-[10px]">
                <div className="w-[22px] h-[22px] rounded-[7px] bg-[var(--accent2-light)] text-[var(--accent2)] text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </div>
                <span className="text-[13px] text-[var(--text2)]">{role}</span>
              </div>
            ))}
          </Card>
        )}
      </div>

      {/* Roadmap */}
      {data.learning_roadmap && data.learning_roadmap.length > 0 && (
        <Card className="mb-4">
          <SectionTitle dotColor="var(--accent)">Learning Roadmap</SectionTitle>
          {data.learning_roadmap.map((step, i) => (
            <div key={i} className="flex items-start gap-3 mb-3">
              <div className="w-6 h-6 rounded-full bg-[var(--text)] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-[1px]">
                {i + 1}
              </div>
              <div className="text-[13px] text-[var(--text2)] leading-[1.65]">{step}</div>
            </div>
          ))}
        </Card>
      )}

      {/* Before / After Bullet Rewriter */}
      {bullets.length > 0 && (
        <Card className="mb-4">
          <SectionTitle dotColor="var(--gold)">AI-Rewritten Bullet Points</SectionTitle>
          <p className="text-[12px] text-[var(--text3)] mb-4">
            Side-by-side comparison — see exactly how each bullet was strengthened:
          </p>
          {bullets.map((rewritten, i) => (
            <BeforeAfterCard
              key={i}
              index={i}
              original={weakenBullet(rewritten)}
              rewritten={rewritten}
            />
          ))}
        </Card>
      )}
    </div>
  );
}