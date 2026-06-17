import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export function AuthOverlay() {
  const { isAuthenticated, signIn } = useAuth();

  if (isAuthenticated) return null;

  return (
    <div
      className="fixed inset-0 bg-[rgba(248,246,241,0.92)] backdrop-blur-[20px] z-[200] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-10 md:p-14 text-center shadow-lg max-w-[480px] w-full"
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-[12px] mb-8">
          <div className="w-10 h-10 rounded-xl bg-[var(--text)] flex items-center justify-center shadow-md">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
              <path d="M2 3h12M2 7h8M2 11h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-serif text-[24px] text-[var(--text)] tracking-tight">ResumeIQ</span>
        </div>

        {/* Free badge */}
        <div className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-[var(--accent-light)] text-[var(--accent)] text-[12px] font-bold mb-8 uppercase tracking-[0.06em]">
          <span>✦</span>
          Unlimited AI Analysis · 100% Free
        </div>

        <h2 className="text-[clamp(28px,4vw,34px)] leading-[1.1] mb-5">
          Level up your career with AI.
        </h2>

        <p className="text-[15px] text-[var(--text2)] leading-[1.7] mb-10 max-w-[340px] mx-auto">
          Sign in with your free <strong>Puter</strong> account to unlock unlimited ATS scoring, skills gap analysis, and interview prep.
        </p>

        <Button
          variant="primary"
          size="lg"
          onClick={signIn}
          className="w-full justify-center h-[56px] text-[16px]"
          id="puter-signin-btn"
        >
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="mr-2">
            <path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="white" strokeWidth="1.6" />
            <path d="M8 8a2 2 0 100-4 2 2 0 000 4zM4 13.5s.5-3 4-3 4 3 4 3" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          Get Started for Free
        </Button>

        <div className="mt-6 flex flex-col gap-2">
          <p className="text-[12px] text-[var(--text3)]">
            Powered by <strong>claude-sonnet-4-5</strong>
          </p>
          <p className="text-[11px] text-[var(--text2)] opacity-60">
            No credit card. No API key. No waitlist.
          </p>
        </div>
      </motion.div>
    </div>
  );
}