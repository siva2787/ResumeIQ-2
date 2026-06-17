import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppScreen, AnalysisResult, AnalysisMeta,
  AnalysisOptions, JobTargetForm, ResultTab,
} from '@/types';

interface AppState {
  isAuthenticated: boolean;
  username: string;
  setAuth: (authenticated: boolean, username?: string) => void;

  screen: AppScreen;
  setScreen: (screen: AppScreen) => void;

  currentFile: File | null;
  setFile: (file: File | null) => void;

  form: JobTargetForm;
  setForm: (form: Partial<JobTargetForm>) => void;

  options: AnalysisOptions;
  setOption: (key: keyof AnalysisOptions, value: boolean) => void;

  currentStep: number;
  setStep: (step: number) => void;

  analysisResult: AnalysisResult | null;
  analysisMeta: AnalysisMeta | null;
  setResult: (result: AnalysisResult, meta: AnalysisMeta) => void;

  activeTab: ResultTab;
  setActiveTab: (tab: ResultTab) => void;

  resetToUpload: () => void;
}

const DEFAULT_OPTIONS: AnalysisOptions = {
  wantJD: true, wantRoast: false, wantRewrite: true, wantInterview: true,
};
const DEFAULT_FORM: JobTargetForm = { company: '', jobTitle: '', jd: '' };

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      username: '',
      setAuth: (authenticated, username = '') => set({ isAuthenticated: authenticated, username }),

      screen: 'upload',
      setScreen: (screen) => set({ screen }),

      currentFile: null,
      setFile: (file) => set({ currentFile: file }),

      form: DEFAULT_FORM,
      setForm: (partial) => set((state) => ({ form: { ...state.form, ...partial } })),

      options: DEFAULT_OPTIONS,
      setOption: (key, value) => set((state) => ({ options: { ...state.options, [key]: value } })),

      currentStep: 0,
      setStep: (step) => set({ currentStep: step }),

      analysisResult: null,
      analysisMeta: null,
      setResult: (result, meta) => set({ analysisResult: result, analysisMeta: meta }),

      activeTab: 'overview',
      setActiveTab: (tab) => set({ activeTab: tab }),

      resetToUpload: () => set({
        currentFile: null,
        analysisResult: null,
        analysisMeta: null,
        form: DEFAULT_FORM,
        options: DEFAULT_OPTIONS,
        activeTab: 'overview',
        currentStep: 0,
        screen: 'upload',
      }),
    }),
    {
      name: 'resumeiq-store',
      partialize: (state) => ({
        analysisResult: state.analysisResult,
        analysisMeta: state.analysisMeta,
        activeTab: state.activeTab,
        screen: state.screen === 'results' ? 'results' : 'upload',
      }),
    }
  )
);