import { BrainCircuit } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

const FEATURES = [
  { icon: '⚡', title: 'ATS Scoring' },
  { icon: '🎯', title: 'Skill Gap Analysis' },
  { icon: '💬', title: 'Interview Prep' },
  { icon: '📚', title: 'Learning Roadmap' },
];

export function AuthOverlay() {
  const { isAuthenticated, signIn } = useAuth();
  if (isAuthenticated) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
      role="dialog"
      aria-modal="true"
    >
      <div className="aurora-bg">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      {/* Left image panel */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex absolute left-0 top-0 bottom-0 items-center justify-center pointer-events-none select-none"
        style={{ width: 'calc(50% - 230px)', paddingLeft: 40, paddingRight: 32 }}
      >
        <div style={{ width: '100%', maxWidth: 380, position: 'relative' }}>
          <div style={{
            position: 'absolute', inset: -32, borderRadius: 56,
            background: 'radial-gradient(ellipse at center, rgba(45,106,79,0.20) 0%, transparent 72%)',
            filter: 'blur(32px)',
          }} />
          <img
            src="/login-hero.png"
            alt=""
            style={{
              width: '100%',
              borderRadius: 28,
              boxShadow: '0 40px 100px -20px rgba(45,106,79,0.30), 0 0 0 1px rgba(45,106,79,0.10)',
              animation: 'authFloat1 4.2s ease-in-out infinite',
              position: 'relative',
            }}
          />
        </div>
      </motion.div>

      {/* Right image panel */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex absolute right-0 top-0 bottom-0 items-center justify-center pointer-events-none select-none"
        style={{ width: 'calc(50% - 230px)', paddingRight: 40, paddingLeft: 32 }}
      >
        <div style={{ width: '100%', maxWidth: 380, position: 'relative' }}>
          <div style={{
            position: 'absolute', inset: -32, borderRadius: 56,
            background: 'radial-gradient(ellipse at center, rgba(92,75,138,0.20) 0%, transparent 72%)',
            filter: 'blur(32px)',
          }} />
          <img
            src="/resume-hero.png"
            alt="Resume analysis"
            style={{
              width: '100%',
              borderRadius: 28,
              boxShadow: '0 40px 100px -20px rgba(92,75,138,0.30), 0 0 0 1px rgba(92,75,138,0.10)',
              animation: 'authFloat2 4.8s ease-in-out infinite',
              position: 'relative',
            }}
          />
        </div>
      </motion.div>

      {/* Center login card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full text-center"
        style={{
          maxWidth: 460,
          borderRadius: 28,
          padding: '44px 48px 40px',
          background: 'rgba(255,255,255,0.88)',
          backdropFilter: 'blur(24px)',
          border: '1px solid var(--border)',
          boxShadow: '0 32px 80px -16px rgba(45,41,38,0.18), 0 0 0 1px rgba(255,255,255,0.6) inset',
        }}
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1A73E8, #00BFA5)', boxShadow: '0 6px 20px -4px rgba(26,115,232,0.4)' }}>
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold" style={{ background: 'linear-gradient(135deg, #1A73E8, #00BFA5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ResumeIQ</span>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: 'var(--accent-light)', color: 'var(--accent)', fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          <span>✦</span> Unlimited AI Analysis · 100% Free
        </div>

        {/* Heading */}
        <h2 className="font-serif mb-3" style={{ fontSize: 'clamp(24px,3vw,30px)', lineHeight: 1.15, color: 'var(--ink)' }}>
          Level up your career with AI.
        </h2>

        {/* Subtext */}
        <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 28, maxWidth: 320, marginLeft: 'auto', marginRight: 'auto' }}>
          Sign in with your free <strong>Puter</strong> account to unlock unlimited ATS scoring, skill gap analysis, and interview prep.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {FEATURES.map(({ icon, title }) => (
            <span
              key={title}
              style={{
                fontSize: 12, padding: '7px 14px', borderRadius: 99,
                background: 'var(--bg2)', border: '1px solid var(--border)',
                color: 'var(--text2)', fontWeight: 600,
              }}
            >
              {icon} {title}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Button
          variant="primary"
          size="lg"
          onClick={signIn}
          className="w-full justify-center btn-zoom"
          style={{ height: 56, fontSize: 16, borderRadius: 14 }}
          id="puter-signin-btn"
        >
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="mr-2">
            <path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="white" strokeWidth="1.6" />
            <path d="M8 8a2 2 0 100-4 2 2 0 000 4zM4 13.5s.5-3 4-3 4 3 4 3" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          Get Started for Free
        </Button>

        {/* Footer */}
        <div className="mt-6 flex flex-col gap-1">
          <p style={{ fontSize: 12, color: 'var(--text3)' }}>Powered by <strong>claude-sonnet-5-6</strong></p>
          <p style={{ fontSize: 11, color: 'var(--text3)', opacity: 0.6 }}>No credit card. No API key. No waitlist.</p>
        </div>
      </motion.div>

      <style>{`
        @keyframes authFloat1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-14px) rotate(0.5deg); }
          66% { transform: translateY(-6px) rotate(-0.5deg); }
        }
        @keyframes authFloat2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(-0.5deg); }
          66% { transform: translateY(-18px) rotate(0.5deg); }
        }
      `}</style>
    </div>
  );
}