import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useFileUpload } from '@/hooks/useFileUpload';
import { useToast } from '@/hooks/useToast';

export function UploadZone() {
  const { currentFile, setValidatedFile, clearFile, fileSizeLabel, acceptedTypes } =
    useFileUpload();
  const { error: toastError } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleSelect = (file: File) => {
    const result = setValidatedFile(file);
    if (result.error) toastError(result.error);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleSelect(e.target.files[0]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files?.[0]) handleSelect(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const triggerInput = () => {
    if (!currentFile) inputRef.current?.click();
  };

  return (
    <motion.div
      onClick={triggerInput}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      animate={{
        borderColor: dragOver
          ? 'var(--accent)'
          : currentFile
            ? 'var(--accent)'
            : 'var(--border2)',
        backgroundColor: dragOver
          ? 'var(--accent-light)'
          : currentFile
            ? '#F0FAF4'
            : 'var(--surface)',
        y: dragOver ? -4 : 0,
        boxShadow: dragOver ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 0 0 3px var(--accent-light), 0 16px 40px -10px rgba(45, 106, 79, 0.4)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="border-2 border-dashed rounded-xl p-16 text-center cursor-pointer relative overflow-hidden transition-all duration-300 group hover:border-[var(--accent)]"
      id="upload-zone"
      role="button"
      tabIndex={0}
      aria-label="Upload your resume"
      onKeyDown={(e) => e.key === 'Enter' && triggerInput()}
    >
      {!currentFile ? (
        <div id="upload-idle" className="flex flex-col items-center">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-2xl bg-[var(--bg2)] border border-[var(--border)] flex items-center justify-center mb-6 shadow-sm group-hover:bg-[var(--surface)] transition-colors"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
              <path
                d="M12 16V8M8 12l4-4 4 4"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="3" y="3" width="18" height="18" rx="4" stroke="var(--border2)" strokeWidth="1.5" />
            </svg>
          </motion.div>
          <div className="text-[18px] font-bold text-[var(--text)] mb-2 tracking-tight">
            Drop your resume here
          </div>
          <div className="text-[14px] text-[var(--text3)] font-medium">
            Supports PDF, DOCX, TXT · Up to 5MB
          </div>
        </div>
      ) : (
        <div id="upload-done" className="flex flex-col items-center py-4">
          <div className="w-16 h-16 rounded-full bg-[var(--accent)] text-white flex items-center justify-center mb-5 shadow-lg shadow-[var(--accent-light)]">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="text-[18px] font-bold text-[var(--accent)] mb-1 tracking-tight">
            {currentFile.name}
          </div>
          <div className="text-[13px] text-[var(--text3)] mb-6 font-mono font-medium">{fileSizeLabel}</div>
          <button
            className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold border-2 border-[var(--border)] rounded-full bg-[var(--surface)] text-[var(--text2)] hover:bg-[var(--bg2)] hover:text-[var(--text)] hover:border-[var(--text3)] transition-all shadow-sm"
            onClick={(e) => {
              e.stopPropagation();
              clearFile();
              if (inputRef.current) inputRef.current.value = '';
            }}
            type="button"
            id="remove-file-btn"
          >
            Replace File
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={acceptedTypes}
        className="hidden"
        onChange={handleInputChange}
        id="file-input"
        aria-hidden="true"
      />
    </motion.div>
  );
}