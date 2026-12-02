import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

export type StatusModalState = {
  type: "success" | "error";
  title: string;
  text: string;
} | null;

interface StatusModalProps {
  status: StatusModalState;
  onClose: () => void;
}

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12l5 5L20 7" />
  </svg>
);

const ErrorIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden="true">
    <path d="M12 7v6" />
    <path d="M12 17h.01" />
  </svg>
);

export const StatusModal = ({ status, onClose }: StatusModalProps) => {
  // Esc tugmasi bilan yopish
  useEffect(() => {
    if (!status) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [status, onClose]);

  const isSuccess = status?.type === "success";

  return createPortal(
    <AnimatePresence>
      {status && (
        <motion.div
          key="status-modal"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]/75 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="status-modal-title"
            className={`w-full max-w-sm rounded-2xl border bg-tertiary px-7 py-8 text-center shadow-card ${
              isSuccess ? "border-[#915EFF]" : "border-red-500/70"
            }`}
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full ${
                isSuccess ? "bg-emerald-500/20 text-emerald-300" : "bg-red-500/20 text-red-300"
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 400, damping: 15 }}
            >
              {isSuccess ? <CheckIcon /> : <ErrorIcon />}
            </motion.div>

            <h3 id="status-modal-title" className="text-xl font-bold text-white">
              {status.title}
            </h3>
            <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-secondary">
              {status.text}
            </p>

            <button
              type="button"
              autoFocus
              onClick={onClose}
              className={`mt-7 w-full rounded-xl py-3 font-semibold text-white outline-none transition-all duration-200 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-white/60 ${
                isSuccess ? "bg-[#915EFF]" : "bg-red-500/80"
              }`}
            >
              Yopish
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default StatusModal;
