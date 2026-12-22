import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface ConfirmationToastProps {
  message: string | null;
  actionLabel?: string;
  onAction?: () => void;
}

export function ConfirmationToast({ message, actionLabel, onAction }: ConfirmationToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 z-[70] flex justify-center px-gutter"
      style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}>
      
      <AnimatePresence>
        {message &&
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22 }}
          role="status"
          className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-control border border-white/10 bg-tochi-navy-deep px-4 py-3 text-white shadow-glass">
          
            <CheckCircle2 className="h-5 w-5 shrink-0 text-tochi-green" aria-hidden="true" />
            <p className="flex-1 text-sm">{message}</p>
            {actionLabel && onAction &&
          <button
            type="button"
            onClick={onAction}
            className="shrink-0 rounded-md text-xs font-semibold tracking-[0.12em] text-tochi-green transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-tochi-green">
            
                {actionLabel}
              </button>
          }
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
