import { useEffect, useRef } from 'react';

interface MiniScoreBarProps {
  label: string;
  value: number;
  color: string;
}

export function MiniScoreBar({ label, value, color }: MiniScoreBarProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;
    barRef.current.style.width = '0%';
    const t = setTimeout(() => {
      if (barRef.current) barRef.current.style.width = `${value}%`;
    }, 120);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-[11px] text-[var(--text3)] font-medium">{label}</span>
        <span
          className="text-[12px] font-bold font-mono"
          style={{ color }}
        >
          {value}
        </span>
      </div>
      <div className="h-[5px] bg-[var(--bg2)] rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full"
          style={{
            width: '0%',
            background: color,
            transition: 'width 1.4s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
      </div>
    </div>
  );
}