import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { ScoreHeroCard } from '@/components/results/ScoreHeroCard';
import { TabBar } from '@/components/results/TabBar';
import { CandidateProfileCard } from '@/components/results/CandidateProfileCard';
import { OverviewTab } from '@/components/results/tabs/OverviewTab';
import { SkillsTab } from '@/components/results/tabs/SkillsTab';
import { SuggestionsTab } from '@/components/results/tabs/SuggestionsTab';
import { InterviewTab } from '@/components/results/tabs/InterviewTab';
import { JDMatchTab } from '@/components/results/tabs/JDMatchTab';
import { RoastTab } from '@/components/results/tabs/RoastTab';
import { LearningTab } from '@/components/results/tabs/LearningTab';
import { ScenarioTab } from '@/components/results/tabs/ScenarioTab';
import { exportToCSV } from '@/utils/exportCSV';
import type { ResultTab } from '@/types';

function ExportPDFButton() {
  const [exporting, setExporting] = useState(false);
  const handleExport = () => {
    setExporting(true);
    // Show all print sections, print, then hide again
    document.querySelectorAll('.print-section').forEach(el => (el as HTMLElement).style.display = 'block');
    setTimeout(() => {
      window.print();
      document.querySelectorAll('.print-section').forEach(el => (el as HTMLElement).style.display = 'none');
      setExporting(false);
    }, 150);
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      className="flex items-center gap-[6px] text-[12px] font-semibold text-[var(--text2)] border border-[var(--border)] bg-[var(--surface)] px-4 py-[7px] rounded-lg cursor-pointer transition-all hover:bg-[var(--bg2)] hover:border-[var(--text3)] hover:text-[var(--text)] disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {exporting ? (
        <><svg className="animate-spin" width="13" height="13" viewBox="0 0 13 13" fill="none">
          <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="20" strokeDashoffset="10" />
        </svg>Preparing…</>
      ) : (
        <><svg width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path d="M7 1v8M4 6l3 3 3-3M2 10v1a1 1 0 001 1h8a1 1 0 001-1v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>Export PDF</>
      )}
    </button>
  );
}

function ExportCSVButton() {
  const { analysisResult, analysisMeta } = useAppStore();
  const handleExport = () => {
    if (!analysisResult || !analysisMeta) return;
    exportToCSV(analysisResult, analysisMeta);
  };
  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-[6px] text-[12px] font-semibold text-[var(--text2)] border border-[var(--border)] bg-[var(--surface)] px-4 py-[7px] rounded-lg cursor-pointer transition-all hover:bg-[var(--bg2)] hover:border-[var(--text3)] hover:text-[var(--text)]"
    >
      <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
        <path d="M2 2h6l3 3v7a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1zM8 2v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Export CSV
    </button>
  );
}

// Print-only section wrapper — hidden on screen, visible when printing
function PrintSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="print-section" style={{ display: 'none' }}>
      <h2 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, marginTop: 24, borderBottom: '1px solid #eee', paddingBottom: 4 }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

export function ResultsScreen() {
  const { analysisResult, analysisMeta, resetToUpload } = useAppStore();
  const [activeTab, setActiveTab] = useState<ResultTab>('overview');

  if (!analysisResult || !analysisMeta) return null;

  const tabs: ResultTab[] = ['overview', 'skills', 'suggestions'];
  if (analysisResult.interview_questions) tabs.push('interview');
  if (analysisResult.interview_questions?.scenario?.length) tabs.push('scenario');
  if (analysisResult.jd_match_percent != null) tabs.push('jd match');
  if (analysisResult.roast_feedback) tabs.push('roast');
  if (analysisResult.learning_roadmap?.length) tabs.push('learning');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab data={analysisResult} />;
      case 'skills': return <SkillsTab data={analysisResult} />;
      case 'suggestions': return <SuggestionsTab data={analysisResult} />;
      case 'interview': return <InterviewTab data={analysisResult} />;
      case 'scenario': return <ScenarioTab data={analysisResult} />;
      case 'jd match': return <JDMatchTab data={analysisResult} />;
      case 'roast': return <RoastTab data={analysisResult} />;
      case 'learning': return <LearningTab data={analysisResult} targetRole={analysisMeta.jobTitle} />;
      default: return null;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Top bar */}
      <div className="flex items-center justify-between mb-7 no-print">
        <button
          className="flex items-center gap-[6px] text-[13px] text-[var(--text2)] cursor-pointer border-none bg-none font-sans py-[6px] transition-colors hover:text-[var(--text)]"
          onClick={resetToUpload}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          New Analysis
        </button>
        <div className="flex items-center gap-2">
          <ExportCSVButton />
          <ExportPDFButton />
        </div>
      </div>

      {/* Candidate profile */}
      {(analysisResult.candidate_name || analysisResult.education || analysisResult.work_experience) && (
        <CandidateProfileCard data={analysisResult} targetRole={analysisMeta.jobTitle} />
      )}

      {/* Hero score card */}
      <ScoreHeroCard data={analysisResult} meta={analysisMeta} />

      {/* Tabs — hidden when printing */}
      <div className="no-print">
        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Print-only: all tabs rendered statically ── */}
      <PrintSection title="Overview"><OverviewTab data={analysisResult} /></PrintSection>
      <PrintSection title="Skills"><SkillsTab data={analysisResult} /></PrintSection>
      <PrintSection title="Suggestions"><SuggestionsTab data={analysisResult} /></PrintSection>
      {analysisResult.interview_questions && (
        <PrintSection title="Interview Questions"><InterviewTab data={analysisResult} /></PrintSection>
      )}
      {analysisResult.interview_questions?.scenario?.length && (
        <PrintSection title="Scenario Questions"><ScenarioTab data={analysisResult} /></PrintSection>
      )}
      {analysisResult.jd_match_percent != null && (
        <PrintSection title="JD Match"><JDMatchTab data={analysisResult} /></PrintSection>
      )}
      {analysisResult.roast_feedback && (
        <PrintSection title="Roast"><RoastTab data={analysisResult} /></PrintSection>
      )}
      {analysisResult.learning_roadmap?.length && (
        <PrintSection title="Learning Roadmap"><LearningTab data={analysisResult} targetRole={analysisMeta.jobTitle} /></PrintSection>
      )}
    </motion.div>
  );
}