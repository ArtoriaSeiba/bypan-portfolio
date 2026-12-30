import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { EASE_EXIT, SPRING_SNAP } from '../utils/motion';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: SPRING_SNAP }}
            exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.12, ease: EASE_EXIT } }}
            className="console-titlebar flex max-w-[calc(100vw-2rem)] items-center gap-2 whitespace-nowrap border-2 border-ink bg-ink px-4 py-2 font-sans text-xs font-medium text-canvas shadow-[4px_4px_0_0_#166D45] sm:text-sm"
          >
            <Check className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
