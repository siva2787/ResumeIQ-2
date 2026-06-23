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

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="hidden lg:flex flex-col items-center justify-center relative select-none"
      aria-hidden="true"
    >
      <div className="relative w-[260px]">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 shadow-xl animate-float">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[var(--accent-light)] flex items-center justify-center text-[var(--accent)] font-bold text-sm">JS</div>
            <div>
              <div className="h-3 w-24 bg-[var(--border2)] rounded-full mb-1" />
              <div className="h-2 w-16 bg-[var(--border)] rounded-full" />
            </div>
          </div>
          <div className="space-y-2 mb-4">
            <div className="h-2 w-full bg-[var(--border)] rounded-full" />
            <div className="h-2 w-5/6 bg-[var(--border)] rounded-full" />
            <div className="h-2 w-4/6 bg-[var(--border)] rounded-full" />
          </div>
          <div className="h-px bg-[var(--border)] mb-3" />
          <div className="space-y-2 mb-4">
            <div className="h-2 w-full bg-[var(--border)] rounded-full" />
            <div className="h-2 w-3/4 bg-[var(--border)] rounded-full" />
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-[11px] text-[var(--text3)] font-bold tracking-wide uppercase">ATS Score</span>
            <span className="text-[13px] font-bold text-[var(--accent)] bg-[var(--accent-light)] px-3 py-1 rounded-full">92 / 100</span>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute -top-4 -right-8 bg-[var(--surface)] border border-[var(--border)] rounded-xl px-3 py-2 shadow-lg flex items-center gap-2"
        >
          <span className="text-base">✅</span>
          <span className="text-[11px] font-bold text-[var(--text2)]">Skills matched</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-4 -left-8 bg-[var(--surface)] border border-[var(--border)] rounded-xl px-3 py-2 shadow-lg flex items-center gap-2"
        >
          <span className="text-base">🎯</span>
          <span className="text-[11px] font-bold text-[var(--text2)]">Role fit: 89%</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute top-1/2 -left-12 -translate-y-1/2 bg-[var(--surface)] border border-[var(--border)] rounded-xl px-3 py-2 shadow-lg flex items-center gap-2"
        >
          <span className="text-base">💡</span>
          <span className="text-[11px] font-bold text-[var(--text2)]">20 questions</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function UploadPage() {
  const { currentFile } = useFileUpload();
  const { startAnalysis } = useAnalysis();
  const { error: showError } = useToast();
  const { screen } = useAppStore();

  const isLoading = screen === 'loading';

  const handleAnalyse = () => {
    if (!currentFile) {
      showError('Please upload your resume first.');
      const zone = document.getElementById('upload-zone');
      if (zone) {
        zone.style.animation = 'none';
        void zone.offsetHeight;
        zone.style.animation = 'shake 0.4s ease';
        zone.addEventListener('animationend', () => (zone.style.animation = ''), { once: true });
      }
      return;
    }
    startAnalysis();
  };

  return (
    <div className="space-y-10 md:space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-center">
        <div className="animate-fade-up max-w-[720px]" style={fadeUp(0)}>
          <div className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-[var(--accent-light)] text-[var(--accent)] text-[12px] font-bold tracking-[0.05em] mb-8 uppercase">
            <span className="w-[8px] h-[8px] rounded-full bg-[var(--accent)] animate-blink" aria-hidden="true" />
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

          <div className="flex gap-12 md:gap-16 flex-wrap">
            {STATS.map(({ num, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-[32px] leading-none text-[var(--text)] tracking-tight font-serif">{num}</span>
                <span className="text-[12px] text-[var(--text3)] font-bold tracking-[0.08em] uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <HeroVisual />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
        <div className="space-y-8">
          <JobTargetForm />
          <div className="animate-fade-up" style={fadeUp(140)}>
            <UploadZone />
          </div>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-[110px]">
          <AnalysisOptions />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
          >
            <button
              id="analyse-btn"
              onClick={handleAnalyse}
              disabled={isLoading}
              className="btn-zoom w-full h-[64px] rounded-2xl relative overflow-hidden flex items-center justify-center gap-3 text-[17px] font-bold text-white disabled:opacity-60 disabled:pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, #2D6A4F 0%, #52B788 40%, #5C4B8A 100%)',
                boxShadow: '0 4px 24px rgba(45,106,79,0.35), 0 2px 8px rgba(92,75,138,0.2)',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)',
                  backgroundSize: '200% 100%',
                  animation: 'auroraShimmer 2.4s linear infinite',
                }}
              />
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 3L4 14H12L11 21L20 10H12L13 3Z" fill="url(#bolt-gradient)" stroke="white" strokeWidth="0.5" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="bolt-gradient" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#A855F7" />
                      <stop offset="100%" stopColor="#6366F1" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
              <span className="relative">Analyse Resume</span>
            </button>
            <p className="text-center text-[12px] text-[var(--text3)] mt-4">
              Takes ~15 seconds · 100% Free
            </p>
          </motion.div>
        </aside>
      </div>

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