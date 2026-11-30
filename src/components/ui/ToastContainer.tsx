'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      aria-live="polite"
      className="fixed top-20 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-2 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.variant === 'success'
              ? CheckCircle2
              : toast.variant === 'warning'
                ? AlertTriangle
                : Info;
          const borderAccent =
            toast.variant === 'success'
              ? 'border-l-4 border-l-teal'
              : toast.variant === 'warning'
                ? 'border-l-4 border-l-orange'
                : 'border-l-4 border-l-navy-light';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-xl border border-gray-200 dark:border-slate-700 ${borderAccent}`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 mt-0.5 ${
                  toast.variant === 'success'
                    ? 'text-teal'
                    : toast.variant === 'warning'
                      ? 'text-orange'
                      : 'text-navy-light dark:text-orange-light'
                }`}
              />
              <div className="flex-1 text-sm">
                <p className="font-semibold text-navy dark:text-cream">{toast.title}</p>
                {toast.description && (
                  <p className="text-gray-600 dark:text-gray-300 mt-0.5 text-xs">{toast.description}</p>
                )}
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
