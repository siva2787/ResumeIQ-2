import { BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';

const NAV_PILLS = [
  { icon: '⚡', label: 'ATS Scoring' },
  { icon: '🎯', label: 'Skill Gap' },
  { icon: '💬', label: 'Interview Prep' },
];

export function Header() {
  const { screen, resetToUpload } = useAppStore();
  const { username, signOut } = useAuth();

  return (
    <>
      <style>{`
        .logo-gradient-bg { background: linear-gradient(135deg, #1A73E8, #00BFA5); }
        .logo-gradient-text {
          background: linear-gradient(135deg, #1A73E8, #00BFA5);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
      <header className="bg-[rgba(248,246,241,0.85)] backdrop-blur-[16px] border-b border-[var(--border)] h-[70px] flex items-center sticky top-0 z-[100]">
        <div className="app-container flex items-center justify-between w-full">

          <a
            href="#"
            className="flex items-center gap-[10px] no-underline group flex-shrink-0"
            onClick={(e) => { e.preventDefault(); resetToUpload(); }}
            aria-label="ResumeIQ home"
          >
            <div className="logo-gradient-bg w-9 h-9 rounded-xl flex items-center justify-center shadow-md transition-shadow group-hover:shadow-blue-500/40 flex-shrink-0">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="logo-gradient-text text-xl font-bold">ResumeIQ</span>
            <span className="text-[10px] font-bold font-sans px-[8px] py-[3px] rounded-[10px] bg-[var(--accent-light)] text-[var(--accent)] tracking-[0.08em] mt-[2px]">
              PRO
            </span>
          </a>

          <div className="hidden md:flex items-center gap-2">
            {NAV_PILLS.map(({ icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="flex items-center gap-[6px] px-[12px] py-[6px] rounded-full bg-[var(--bg2)] border border-[var(--border)] text-[12px] text-[var(--text2)] font-medium hover:border-[var(--border2)] hover:bg-[var(--surface)] transition-all cursor-default"
              >
                <span className="text-[13px]">{icon}</span>
                {label}
              </motion.div>
            ))}
          </div>

          <div className="flex items-center gap-[12px]">
            {username && (
              <span className="text-[13px] text-[var(--text3)] hidden md:inline font-medium">
                {username}
              </span>
            )}
            {screen === 'results' && (
              <motion.div
                whileHover={{ scale: 0.93 }}
                whileTap={{ scale: 0.88 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="hidden sm:inline-flex"
              >
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetToUpload}
                  id="new-analysis-btn"
                >
                  + New Analysis
                </Button>
              </motion.div>
            )}
            <motion.div
              whileHover={{ scale: 0.93 }}
              whileTap={{ scale: 0.88 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="inline-flex"
            >
              <Button variant="outline" size="sm" onClick={signOut} id="signout-btn">
                Sign out
              </Button>
            </motion.div>
          </div>

        </div>
      </header>
    </>
  );
}