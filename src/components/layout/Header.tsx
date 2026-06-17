import { useAppStore } from '@/store/useAppStore';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';

export function Header() {
  const { screen, resetToUpload } = useAppStore();
  const { username, signOut } = useAuth();

  return (
    <header className="bg-[rgba(248,246,241,0.85)] backdrop-blur-[16px] border-b border-[var(--border)] h-[70px] flex items-center sticky top-0 z-[100]">
      <div className="app-container flex items-center justify-between w-full">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-[12px] font-serif text-[22px] text-[var(--text)] no-underline group"
          onClick={(e) => { e.preventDefault(); resetToUpload(); }}
          aria-label="ResumeIQ home"
        >
          <div className="w-9 h-9 rounded-xl bg-[var(--text)] flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
              <path d="M2 3h12M2 7h8M2 11h5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
          <span className="tracking-tight">ResumeIQ</span>
          <span className="text-[10px] font-bold font-sans px-[8px] py-[3px] rounded-[10px] bg-[var(--accent-light)] text-[var(--accent)] tracking-[0.08em] mt-[2px]">
            PRO
          </span>
        </a>

        {/* Right side */}
        <div className="flex items-center gap-[12px]">
          {username && (
            <span className="text-[13px] text-[var(--text3)] hidden md:inline font-medium">
              {username}
            </span>
          )}
          {screen === 'results' && (
            <Button
              variant="outline"
              size="sm"
              onClick={resetToUpload}
              id="new-analysis-btn"
              className="hidden sm:flex"
            >
              + New Analysis
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={signOut} id="signout-btn">
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
