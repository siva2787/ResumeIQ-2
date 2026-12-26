export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8 mt-auto">
      <div className="app-container flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[var(--text3)]">
        <div>
          ResumeIQ · Free AI Resume Analysis
        </div>
        <div className="flex items-center gap-4">
          <span>Powered by <strong>Puter.js</strong> + <strong>claude-sonnet-5-6</strong></span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="font-mono text-[11px]">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;