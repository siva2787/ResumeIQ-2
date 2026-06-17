import { motion, AnimatePresence } from 'framer-motion';
import { useToastContext } from '@/context/ToastContext';
import { cn } from '@/lib/utils';

export function ToastContainer() {
  const { toasts, dismissToast } = useToastContext();

  return (
    <div
      className="fixed bottom-6 left-1/2 z-[500] flex flex-col gap-2 pointer-events-none"
      style={{ transform: 'translateX(-50%)' }}
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className={cn(
              'px-5 py-[10px] rounded-[10px] text-[13px] font-medium pointer-events-auto cursor-pointer select-none whitespace-nowrap',
              t.variant === 'error'
                ? 'bg-[var(--red)] text-white'
                : t.variant === 'success'
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--text)] text-white'
            )}
            onClick={() => dismissToast(t.id)}
            role="alert"
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
