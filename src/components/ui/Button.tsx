import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<string, string> = {
  primary:
    'bg-[var(--text)] text-white shadow-md hover:bg-[#000] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-40 disabled:pointer-events-none',
  outline:
    'bg-[var(--surface)] text-[var(--text2)] border-2 border-[var(--border)] shadow-sm hover:bg-[var(--bg2)] hover:text-[var(--text)] hover:border-[var(--text3)]',
  accent:
    'bg-[var(--accent)] text-white shadow-md shadow-[var(--accent-light)] hover:bg-[#235841] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-[var(--text3)] hover:text-[var(--text)] hover:bg-[var(--bg2)]',
};

const sizeStyles: Record<string, string> = {
  sm: 'px-4 py-2 text-[12px] font-bold rounded-xl tracking-tight',
  md: 'px-6 py-3 text-[14px] font-bold rounded-xl tracking-tight',
  lg: 'px-8 py-4 text-[16px] font-bold rounded-2xl tracking-tight',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-2 font-medium font-sans cursor-pointer border-none transition-all duration-[0.18s] whitespace-nowrap',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
