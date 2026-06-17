import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  style?: React.CSSProperties;
}

export function Card({ children, className, padding = 'p-6', style }: CardProps) {
  return (
    <div
      className={cn(
        'bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] shadow-[var(--shadow)]',
        padding,
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

interface SectionTitleProps {
  dotColor?: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionTitle({
  dotColor = 'var(--accent)',
  children,
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-[11px] font-bold text-[var(--text3)] tracking-[0.08em] uppercase mb-4',
        className
      )}
    >
      <span
        className="w-[6px] h-[6px] rounded-full flex-shrink-0"
        style={{ background: dotColor }}
      />
      {children}
    </div>
  );
}