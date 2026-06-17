import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { LOADING_STEPS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import { ResumeDocSkeleton } from '@/components/ui/Skeleton';

export function LoadingScreen() {
  const { currentStep } = useAppStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center py-20 text-center"
    >
      {/* Scan animation */}
      <div className="w-[120px] h-[160px] bg-[var(--surface)] border border-[var(--border)] rounded-[12px] mx-auto mb-8 relative overflow-hidden shadow-[var(--shadow)]">
        <div className="scan-lines-bg" />
        <div className="absolute inset-0">
          <div className="scan-line" />
        </div>
        <ResumeDocSkeleton />
      </div>

      <h2 className="font-serif text-[26px] text-[var(--text)] mb-2">
        Analysing your resume
      </h2>
      <p className="text-[13px] text-[var(--text3)] mb-8">
        Claude AI is reading every line carefully...
      </p>

      {/* Step list */}
      <ul className="text-left inline-flex flex-col gap-[10px]" aria-label="Analysis progress">
        {LOADING_STEPS.map((step, i) => {
          const isDone = i < currentStep;
          const isActive = i === currentStep;

          return (
            <li
              key={i}
              className={`flex items-center gap-[10px] text-[13px] font-mono transition-colors duration-300 ${
                isDone
                  ? 'text-[var(--text2)]'
                  : isActive
                  ? 'text-[var(--accent)] font-medium'
                  : 'text-[var(--text3)]'
              }`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span
                className={`w-[18px] h-[18px] rounded-full border-[1.5px] flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isDone
                    ? 'border-[var(--accent)] bg-[var(--accent)]'
                    : isActive
                    ? 'border-[var(--accent)] bg-[var(--accent-light)]'
                    : 'border-[var(--border2)]'
                }`}
              >
                {isDone && (
                  <span className="text-white text-[9px] font-bold">✓</span>
                )}
                {isActive && <span className="step-spinner" />}
              </span>
              {step.label}
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}
