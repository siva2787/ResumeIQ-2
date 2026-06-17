import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card, SectionTitle } from '@/components/ui/Card';
import { Toggle } from '@/components/ui/Toggle';
import type { AnalysisOptions } from '@/types';

const OPTIONS: {
  key: keyof AnalysisOptions;
  label: React.ReactNode;
  id: string;
}[] = [
    { key: 'wantJD', label: '🎯 Include JD Match Analysis', id: 'toggle-jd' },
    { key: 'wantRoast', label: '🔥 Roast My Resume (brutal but funny)', id: 'toggle-roast' },
    { key: 'wantRewrite', label: '✨ AI Rewrite Weak Bullet Points', id: 'toggle-rewrite' },
    { key: 'wantInterview', label: '🎤 Generate Interview Questions', id: 'toggle-interview' },
  ];

export function AnalysisOptions() {
  const { options, setOption } = useAppStore();

  return (
    <Card
      className="mb-4 animate-fade-up"
      padding="p-7"
      style={{ animationDelay: '180ms' } as React.CSSProperties}
    >
      <SectionTitle dotColor="var(--accent2)">Analysis Options</SectionTitle>
      <div className="divide-y divide-[var(--border)]">
        {OPTIONS.map(({ key, label, id }) => (
          <Toggle
            key={key}
            id={id}
            checked={options[key]}
            onChange={(val) => setOption(key, val)}
            label={label}
          />
        ))}
      </div>
    </Card>
  );
}