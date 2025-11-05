import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Toast({ message, visible, onClose }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 right-4 z-50 px-4 py-2 rounded-xl bg-slate-900/95 text-xs text-slate-100 shadow-lg border border-emerald-400/60"
        >
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 text-sm">✓</span>
            <span>{message}</span>
            <button
              onClick={onClose}
              className="ml-2 text-slate-400 hover:text-slate-200 text-[11px]"
            >
              TUTUP
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
