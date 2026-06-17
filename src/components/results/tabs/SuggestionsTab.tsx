import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';

interface SuggestionsTabProps {
  data: AnalysisResult;
}

export function SuggestionsTab({ data }: SuggestionsTabProps) {
  const suggestions = data.suggestions ?? [];

  return (
    <Card>
      <SectionTitle dotColor="var(--accent2)">Improvement Suggestions</SectionTitle>
      {suggestions.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07 }}
          whileHover={{ x: 3 }}
          className="border border-[var(--border)] rounded-[12px] px-[18px] py-4 mb-[10px] cursor-default transition-all duration-[0.18s] hover:border-[var(--accent)] hover:shadow-[0_2px_12px_rgba(45,106,79,0.08)]"
        >
          <div className="flex items-center gap-2 mb-[7px]">
            <div className="w-7 h-7 rounded-lg bg-[var(--bg2)] flex items-center justify-center text-[14px]">
              {s.icon}
            </div>
            <span className="text-[13px] font-semibold text-[var(--text)]">
              {s.category}
            </span>
          </div>
          <div className="text-[13px] text-[var(--text2)] leading-[1.65]">{s.tip}</div>
        </motion.div>
      ))}
    </Card>
  );
}
