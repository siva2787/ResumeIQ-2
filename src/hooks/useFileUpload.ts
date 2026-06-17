import { useCallback } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { formatBytes } from '@/lib/utils';
import { ACCEPTED_FILE_TYPES } from '@/constants';

const ALLOWED_MIME = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
];

/**
 * Handles file selection, drag-and-drop validation, and file clearing.
 */
export function useFileUpload() {
  const { currentFile, setFile } = useAppStore();

  const isValidType = (file: File): boolean => {
    return (
      ALLOWED_MIME.includes(file.type) ||
      /\.(pdf|docx|txt)$/i.test(file.name)
    );
  };

  const setValidatedFile = useCallback(
    (file: File) => {
      if (!isValidType(file)) {
        return { error: 'Please upload a PDF, DOCX, or TXT file.' };
      }
      setFile(file);
      return { error: null };
    },
    [setFile]
  );

  const clearFile = useCallback(() => {
    setFile(null);
  }, [setFile]);

  const fileSizeLabel = currentFile
    ? `${formatBytes(currentFile.size)} · Ready to analyse`
    : '';

  return {
    currentFile,
    setValidatedFile,
    clearFile,
    fileSizeLabel,
    acceptedTypes: ACCEPTED_FILE_TYPES,
  };
}
