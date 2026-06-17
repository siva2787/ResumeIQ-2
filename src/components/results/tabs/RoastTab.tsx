import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';
import { ROAST_EMOJIS } from '@/constants';

interface RoastTabProps {
  data: AnalysisResult;
}

export function RoastTab({ data }: RoastTabProps) {
  if (!data.roast_feedback || data.roast_feedback.length === 0) {
    return (
      <Card>
        <p className="text-[13px] text-[var(--text3)]">
          Roast mode was not enabled.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <SectionTitle dotColor="var(--red)">🔥 Roast Mode — Brutal but Honest</SectionTitle>

      {data.roast_feedback.map((roast, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="roast-card rounded-[14px] px-[18px] py-4 mb-[10px] text-[14px] text-[var(--text2)] leading-[1.7]"
        >
          <span className="text-[18px] mr-2">{ROAST_EMOJIS[i] ?? '🔥'}</span>
          {roast}
        </motion.div>
      ))}

      <p className="text-[12px] text-[var(--text3)] mt-[14px] italic">
        Now go fix those weaknesses and come back stronger 💪
      </p>
    </Card>
  );
}