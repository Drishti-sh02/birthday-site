import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Heart, Sparkles, X } from "lucide-react";
import { SECRET_SURPRISE } from "../data/memoriesData";

export function SecretSurpriseModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1219]/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Secret birthday surprise"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="airmail-border relative w-full max-w-md rounded-[32px] p-[5px] shadow-2xl"
          >
            <div className="relative rounded-[27px] bg-white p-7 text-center">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close secret surprise"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 hover:bg-red-50"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-lg shadow-red-200">
                <Award className="h-7 w-7" />
              </div>

              <div className="mt-4 inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-semibold text-red-600">
                <Sparkles className="h-3 w-3" />
                <span>{SECRET_SURPRISE.badge}</span>
              </div>

              <h3 className="font-display mt-3 text-3xl font-semibold text-[#2D1219]">
                {SECRET_SURPRISE.title}
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-wide text-red-500 uppercase">
                {SECRET_SURPRISE.subtitle}
              </p>

              <p className="mt-4 rounded-2xl border border-red-100 bg-red-50/50 p-4 text-sm leading-relaxed text-[#5A2935]">
                {SECRET_SURPRISE.message}
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-105"
              >
                <Heart className="h-4 w-4 fill-white" />
                <span>Claim This Coupon</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
