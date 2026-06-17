import { cn } from '@/lib/utils';
import type { ResultTab } from '@/types';

interface TabBarProps {
  tabs: ResultTab[];
  activeTab: ResultTab;
  onTabChange: (tab: ResultTab) => void;
}

export function TabBar({ tabs, activeTab, onTabChange }: TabBarProps) {
  return (
    <div
      className="flex gap-2 bg-[var(--bg2)] border border-[var(--border)] rounded-2xl p-1.5 mb-10 overflow-x-auto no-scrollbar"
      role="tablist"
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={activeTab === tab}
          onClick={() => onTabChange(tab)}
          className={cn(
            'px-6 py-2.5 rounded-xl text-[14px] font-bold whitespace-nowrap transition-all duration-200 cursor-pointer border-none flex-1 md:flex-none',
            activeTab === tab
              ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm'
              : 'bg-transparent text-[var(--text3)] hover:text-[var(--text2)]'
          )}
        >
          {tab.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
