"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiInfo, FiX, FiAlertCircle } from "react-icons/fi";
import { useUIStore } from "@/store/uiStore";

export default function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);
  const removeToast = useUIStore((s) => s.removeToast);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[120] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 border border-border bg-charcoal px-4 py-3 text-ivory shadow-elevated"
          >
            {toast.type === "error" ? (
              <FiAlertCircle className="h-4 w-4 shrink-0 text-terracotta" />
            ) : toast.type === "info" ? (
              <FiInfo className="h-4 w-4 shrink-0 text-sand" />
            ) : (
              <FiCheck className="h-4 w-4 shrink-0 text-sand" />
            )}
            <p className="flex-1 text-xs tracking-wide">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Close notification"
              className="text-taupe-light hover:text-ivory transition-colors"
            >
              <FiX className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
