import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Card, SectionTitle } from '@/components/ui/Card';
import type { AnalysisResult } from '@/types';
import { jdMatchColor, jdMatchLabel } from '@/lib/utils';

interface JDMatchTabProps {
  data: AnalysisResult;
}

export function JDMatchTab({ data }: JDMatchTabProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current || data.jd_match_percent == null) return;
    barRef.current.style.width = '0%';
    const t = setTimeout(() => {
      if (barRef.current)
        barRef.current.style.width = `${data.jd_match_percent}%`;
    }, 120);
    return () => clearTimeout(t);
  }, [data.jd_match_percent]);

  if (data.jd_match_percent == null) {
    return (
      <Card>
        <p className="text-[13px] text-[var(--text3)]">
          No job description was provided.
        </p>
      </Card>
    );
  }

  const pct = data.jd_match_percent;
  const color = jdMatchColor(pct);
  const label = jdMatchLabel(pct);
  const missing = data.jd_missing_skills ?? [];

  return (
    <Card>
      <SectionTitle dotColor={color}>Job Description Match</SectionTitle>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="font-serif text-[52px] leading-none mb-1"
        style={{ color }}
      >
        {pct}
        <span className="text-[24px] text-[var(--text3)]">%</span>
      </motion.div>

      <div className="text-[13px] text-[var(--text2)] mb-2">{label}</div>

      {/* Animated bar */}
      <div className="h-[10px] bg-[var(--bg2)] rounded-full overflow-hidden mt-3 mb-5">
        <div
          ref={barRef}
          className="h-full rounded-full"
          style={{
            width: '0%',
            background: `linear-gradient(90deg, ${color}, var(--accent))`,
            transition: 'width 1.5s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
      </div>

      {/* Missing skills */}
      {missing.length > 0 && (
        <>
          <SectionTitle dotColor="var(--warn)" className="mt-4">
            Skills to Add for This Role
          </SectionTitle>
          <div className="flex flex-wrap gap-2">
            {missing.map((k) => (
              <span
                key={k}
                className="inline-flex items-center px-3 py-[5px] rounded-full text-[12px] font-medium bg-[var(--warn-light)] text-[var(--warn)] border border-dashed border-[var(--warn)]"
              >
                {k}
              </span>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}