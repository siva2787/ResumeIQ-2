import { useToastContext } from '@/context/ToastContext';
import type { ToastVariant } from '@/types';

/** Convenience hook for showing toasts anywhere in the tree. */
export function useToast() {
  const { showToast, dismissToast, toasts } = useToastContext();

  return {
    toast: (message: string, variant?: ToastVariant) =>
      showToast(message, variant),
    success: (message: string) => showToast(message, 'success'),
    error: (message: string) => showToast(message, 'error'),
    dismiss: dismissToast,
    toasts,
  };
}
