import { cn } from '@/lib/utils';
import React from 'react';

interface BadgeProps {
  variant?: 'green' | 'purple' | 'gold' | 'red' | 'warm';
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<string, string> = {
  green:  'bg-[var(--accent-light)]  text-[var(--accent)]',
  purple: 'bg-[var(--accent2-light)] text-[var(--accent2)]',
  gold:   'bg-[var(--gold-light)]    text-[var(--gold)]',
  red:    'bg-[var(--red-light)]     text-[var(--red)]',
  warm:   'bg-[var(--warn-light)]    text-[var(--warn)]',
};

export function Badge({ variant = 'green', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-[10px] py-[4px] rounded-full text-[11px] font-semibold tracking-[0.04em]',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
