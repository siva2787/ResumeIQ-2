import { useCallback } from 'react';
import { useAppStore } from '@/store/useAppStore';
import {
  uploadFileToPuter,
  deleteFileFromPuter,
  runResumeAnalysis,
} from '@/services/puterService';
import { useToastContext } from '@/context/ToastContext';
import { sleep } from '@/lib/utils';
import type { AnalysisMeta } from '@/types';

const BUSY_PATTERNS = [
  /overload/i,
  /rate.?limit/i,
  /too many request/i,
  /capacity/i,
  /busy/i,
  /service.?unavailable/i,
  /529/,
  /503/,
];

function isPuterBusyError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : JSON.stringify(err);
  return BUSY_PATTERNS.some((p) => p.test(msg));
}

/**
 * Orchestrates the full resume analysis pipeline:
 * upload → prompt → AI → parse → render
 */
export function useAnalysis() {
  const {
    currentFile,
    form,
    options,
    setStep,
    setResult,
    setScreen,
  } = useAppStore();

  const { showToast } = useToastContext();

  const startAnalysis = useCallback(async () => {
    if (!currentFile) {
      showToast('No file selected. Please upload your resume first.', 'error');
      return;
    }

    setScreen('loading');
    setStep(0);

    let uploadedPath: string | null = null;

    try {
      // Step 0: Upload to Puter FS
      uploadedPath = await uploadFileToPuter(currentFile);
      setStep(1);

      await sleep(400);
      setStep(2);

      // Step 2: AI analysis (Puter → auto-retry on timeout → Groq fallback via modal)
      const result = await runResumeAnalysis(
        uploadedPath,
        form,
        options,
        currentFile
      );
      setStep(3);

      await sleep(300);
      setStep(4);

      if (uploadedPath) await deleteFileFromPuter(uploadedPath);

      const meta: AnalysisMeta = {
        fileName: currentFile.name,
        company: form.company,
        jobTitle: form.jobTitle,
        wantRoast: options.wantRoast,
        wantJD: options.wantJD,
      };

      await sleep(500);
      setResult(result, meta);
      setScreen('results');

    } catch (err: any) {
      // Cleanup uploaded file in all error cases
      if (uploadedPath) await deleteFileFromPuter(uploadedPath).catch(() => { });

      // User cancelled from the quota modal → go back to upload quietly
      if (err?.message === 'User cancelled backup AI.') {
        setScreen('upload');
        return;
      }

      // Puter busy/overloaded → show persistent retry screen instead of toast
      if (isPuterBusyError(err)) {
        setScreen('retry');
        return;
      }

      // Any other error → show toast and go back to upload
      const message = err instanceof Error ? err.message : 'An unknown error occurred.';
      showToast(`Analysis failed: ${message}`, 'error');
      setScreen('upload');
    }
  }, [currentFile, form, options, setStep, setResult, setScreen, showToast]);

  return { startAnalysis };
}