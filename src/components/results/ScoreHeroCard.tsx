import { ScoreRing } from '@/components/charts/ScoreRing';
import { RadarChart } from '@/components/charts/RadarChart';
import { Badge } from '@/components/ui/Badge';
import { MINI_SCORE_FIELDS, EXPERIENCE_BADGE_COLOR } from '@/constants';
import type { AnalysisResult, AnalysisMeta } from '@/types';
import { motion } from 'framer-motion';

interface ScoreHeroCardProps {
  data: AnalysisResult;
  meta: AnalysisMeta;
}

export function ScoreHeroCard({ data, meta }: ScoreHeroCardProps) {
  const expVariant = (EXPERIENCE_BADGE_COLOR[data.experience_level] ?? 'green') as
    | 'green'
    | 'purple'
    | 'gold'
    | 'red'
    | 'warm';

  const radarScores = MINI_SCORE_FIELDS.map(({ label, key, color }) => ({
    label,
    value: data[key] as number,
    color,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-10 mb-8 shadow-md grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-10 items-center overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-light)] opacity-10 rounded-bl-full -mr-10 -mt-10" />

      {/* Score ring */}
      <div className="flex justify-center">
        <ScoreRing score={data.overall_score} size={140} radius={58} strokeWidth={10} />
      </div>

      {/* Info */}
      <div className="flex-1 space-y-4">
        <div>
          <h2 className="text-[28px] tracking-tight mb-2">
            {meta.fileName || 'Your Resume'}
          </h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant={expVariant} className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider">{data.experience_level}</Badge>
            {(data.top_roles ?? []).slice(0, 2).map((r) => (
              <Badge key={r} variant="purple" className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider">{r}</Badge>
            ))}
          </div>
        </div>

        <p className="text-[15px] text-[var(--text2)] leading-relaxed opacity-90 italic">
          &ldquo;{data.summary}&rdquo;
        </p>

        <div className="text-[13px] text-[var(--accent2)] bg-[var(--accent2-light)] border-l-4 border-[var(--accent2)] px-4 py-3 rounded-r-xl font-medium">
          <span className="mr-2">💬</span> Recruiter Note: {data.recruiter_impression}
        </div>
      </div>

      {/* Radar chart */}
      <div className="flex flex-col items-center justify-center p-4 bg-[var(--bg)] rounded-xl border border-[var(--border)]">
        <RadarChart scores={radarScores} size={220} />
      </div>
    </motion.div>
  );
}