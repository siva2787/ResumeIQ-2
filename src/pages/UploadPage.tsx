import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useAnalysis } from '@/hooks/useAnalysis';
import { useFileUpload } from '@/hooks/useFileUpload';
import { useToast } from '@/hooks/useToast';
import { UploadZone } from '@/components/upload/UploadZone';
import { JobTargetForm } from '@/components/upload/JobTargetForm';
import { AnalysisOptions } from '@/components/upload/AnalysisOptions';
import { Button } from '@/components/ui/Button';
import { STATS } from '@/constants';

const fadeUp = (delay: number): React.CSSProperties => ({
  animationDelay: `${delay}ms`,
});

export function UploadPage() {
  const { currentFile } = useFileUpload();
  const { startAnalysis } = useAnalysis();
  const { error: showError } = useToast();
  const { screen } = useAppStore();

  const isLoading = screen === 'loading';

  const handleAnalyse = () => {
    if (!currentFile) {
      showError('Please upload your resume first.');
      // Shake the upload zone
      const zone = document.getElementById('upload-zone');
      if (zone) {
        zone.style.animation = 'none';
        void zone.offsetHeight; // reflow
        zone.style.animation = 'shake 0.4s ease';
        zone.addEventListener('animationend', () => (zone.style.animation = ''), { once: true });
      }
      return;
    }
    startAnalysis();
  };

  return (
    <div className="space-y-10 md:space-y-16">
      {/* Hero */}
      <div className="animate-fade-up max-w-[720px]" style={fadeUp(0)}>
        <div className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-[var(--accent-light)] text-[var(--accent)] text-[12px] font-bold tracking-[0.05em] mb-8 uppercase">
          <span
            className="w-[8px] h-[8px] rounded-full bg-[var(--accent)] animate-blink"
            aria-hidden="true"
          />
          Live AI Engine · v2.1
        </div>

        <h1 className="text-[clamp(42px,7vw,64px)] leading-[1.05] tracking-[-0.03em] mb-8">
          Know exactly <em className="italic text-gradient-accent">why</em>
          <br />
          your resume works.
        </h1>

        <p className="text-[17px] text-[var(--text2)] leading-[1.7] mb-12 opacity-90">
          Professional-grade ATS scoring, skill gap analysis, and AI-powered rewrites. Built for students who want to land their dream role at top tech companies.
        </p>

        {/* Stats row */}
        <div className="flex gap-12 md:gap-16 flex-wrap">
          {STATS.map(({ num, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="text-[32px] leading-none text-[var(--text)] tracking-tight font-serif">{num}</span>
              <span className="text-[12px] text-[var(--text3)] font-bold tracking-[0.08em] uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
        <div className="space-y-8">
          {/* Job target form */}
          <JobTargetForm />

          {/* Upload zone */}
          <div className="animate-fade-up" style={fadeUp(140)}>
            <UploadZone />
          </div>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-[110px]">
          {/* Analysis options */}
          <AnalysisOptions />

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
          >
            <Button
              variant="primary"
              size="lg"
              className="w-full justify-center h-[64px] text-[18px] shadow-lg shadow-[var(--accent-light)]"
              id="analyse-btn"
              onClick={handleAnalyse}
              loading={isLoading}
              disabled={isLoading}
            >
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none" className="mr-2">
                <path
                  d="M2 8h12M10 4l4 4-4 4"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Start Analysis
            </Button>
            <p className="text-center text-[12px] text-[var(--text3)] mt-4">
              Takes ~15 seconds · 100% Free
            </p>
          </motion.div>
        </aside>
      </div>

      {/* Shake keyframe injected once */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
      `}</style>
    </div>
  );
}