import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ open, title, children, onClose }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:items-center sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            className="glass-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-4 sm:rounded-[32px] sm:p-6"
          >
            <div className="mb-5 flex items-start justify-between gap-4 sm:mb-6">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold sm:text-xl">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-300">Fill in the form to continue.</p>
              </div>
              <button onClick={onClose} className="rounded-2xl bg-slate-100 p-2 dark:bg-slate-800">
                <X size={18} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
