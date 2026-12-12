import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import { REASONS_CARDS } from "../data/memoriesData";
import { recordReasonFlipped } from "../utils/activityStore";
import { ReactionReplyBar } from "./ReactionReplyBar";

function FlipCard({ reason, index, onOpenSpotlight }) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    setFlipped((prev) => {
      if (!prev) recordReasonFlipped(reason);
      return !prev;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onClick={handleFlip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleFlip();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      className="perspective-1000 h-60 w-full cursor-pointer select-none sm:h-64"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="transform-style-3d relative h-full w-full"
      >
        {/* Front Face: Crisp White Card with Red-and-White Gingham Frame */}
        <div className="backface-hidden gingham-red absolute inset-0 rounded-3xl border-2 border-red-200 p-2.5 shadow-lg shadow-red-100/60">
          <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-red-100 bg-white/95 p-5 text-center">
            <span className="font-hand text-3xl font-bold text-red-500">
              #{reason.number}
            </span>
            <div className="my-3 flex h-12 w-12 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-500 shadow-xs">
              <Heart className="h-5 w-5 fill-red-500" />
            </div>
            <p className="text-sm font-semibold text-[#5A2935]">
              Tap to reveal reason ♥
            </p>
          </div>
        </div>

        {/* Back Face: Rich Ruby Velvet Red & Crisp White */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-between rounded-3xl border-2 border-white bg-gradient-to-br from-red-500 via-rose-600 to-red-700 p-5 text-center text-white shadow-xl shadow-red-300/60">
          <div className="flex w-full items-center justify-between text-[11px] font-semibold tracking-wider text-white/85 uppercase">
            <span>#{reason.number}</span>
            <Heart className="h-3.5 w-3.5 fill-white" />
          </div>

          <div className="my-auto px-1">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              {reason.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-red-50 sm:text-sm">
              {reason.detail}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenSpotlight(index);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-red-600 shadow-sm transition hover:scale-105"
          >
            <Sparkles className="h-3 w-3" />
            <span>Pop-Out Keepsake</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CardRevealModal({ index, onClose, onChangeIndex }) {
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const reason = index !== null ? REASONS_CARDS[index] : null;

  // Dramatic mid-air flip animation whenever a card opens or switches
  useEffect(() => {
    if (index === null) return;
    setIsCardFlipped(false);
    const t = setTimeout(() => {
      setIsCardFlipped(true);
      confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.55 },
        colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
      });
    }, 360);
    return () => clearTimeout(t);
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        onChangeIndex((index + 1) % REASONS_CARDS.length);
      if (e.key === "ArrowLeft")
        onChangeIndex((index - 1 + REASONS_CARDS.length) % REASONS_CARDS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onClose, onChangeIndex]);

  const drawRandom = () => {
    let next = Math.floor(Math.random() * REASONS_CARDS.length);
    if (REASONS_CARDS.length > 1 && next === index) {
      next = (next + 1) % REASONS_CARDS.length;
    }
    onChangeIndex(next);
  };

  return (
    <AnimatePresence>
      {reason && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1219]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Keepsake reason card reveal"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-md flex-col items-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close card reveal popup"
              className="mb-3 ml-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-lg transition hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            {/* 3D Mid-Air Spinning Collector Card */}
            <div className="perspective-1000 h-[360px] w-full max-w-[330px] sm:h-[390px]">
              <motion.div
                key={reason.id}
                initial={{ scale: 0.72, y: 40, rotateY: 0 }}
                animate={{
                  scale: 1,
                  y: 0,
                  rotateY: isCardFlipped ? 180 : 0,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setIsCardFlipped((f) => !f)}
                className="transform-style-3d relative h-full w-full cursor-pointer"
              >
                {/* Face-Down Ruby Deck Back */}
                <div className="backface-hidden absolute inset-0 rounded-[32px] border-4 border-white bg-gradient-to-br from-red-600 via-rose-600 to-red-800 p-4 shadow-2xl">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-white/60 text-white">
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    >
                      <Heart className="h-14 w-14 fill-white" />
                    </motion.div>
                    <p className="font-hand mt-3 text-2xl">Revealing...</p>
                  </div>
                </div>

                {/* Revealed Crisp White & Red Keepsake Collector Card */}
                <div className="backface-hidden rotate-y-180 gingham-red absolute inset-0 rounded-[32px] border-4 border-white p-3 shadow-2xl">
                  <div className="relative flex h-full w-full flex-col items-center justify-between rounded-[22px] border-2 border-red-200 bg-white p-6 text-center">
                    <div className="flex w-full items-center justify-between text-xs font-bold tracking-widest text-red-500 uppercase">
                      <span>Reason #{reason.number}</span>
                      <Heart className="h-4 w-4 fill-red-500 text-red-600" />
                    </div>

                    <div className="my-auto">
                      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
                        <Sparkles className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#2D1219] sm:text-3xl">
                        {reason.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#6B3A46]">
                        {reason.detail}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-red-400">
                      <Heart className="h-3 w-3 fill-red-400" />
                      <span>Tap card to flip</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Popup Controls */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex(
                    (index - 1 + REASONS_CARDS.length) % REASONS_CARDS.length
                  )
                }
                aria-label="Previous reason card"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-md transition hover:scale-105"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={drawRandom}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:scale-105"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Draw Another Card ♥</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % REASONS_CARDS.length)}
                aria-label="Next reason card"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-md transition hover:scale-105"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 w-full max-w-[330px] rounded-3xl border border-red-200 bg-white/95 p-2 shadow-xl">
              <ReactionReplyBar
                targetType="reason"
                targetId={reason.id}
                targetTitle={reason.title}
                placeholder="React or reply to this card..."
                compact
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ReasonsSection() {
  const [spotlightIndex, setSpotlightIndex] = useState(null);

  const openRandomCard = () => {
    const idx = Math.floor(Math.random() * REASONS_CARDS.length);
    setSpotlightIndex(idx);
  };

  return (
    <section id="reasons" className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Heart className="h-3.5 w-3.5 fill-red-500" />
          <span>Interactive Keepsakes</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          Reasons Why You're My Favourite Person ♡
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          Tap any card to flip it over—or draw a surprise card for a full keepsake reveal.
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={openRandomCard}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-red-300 bg-white px-5 py-2.5 text-xs font-semibold text-red-600 shadow-sm transition hover:bg-red-500 hover:text-white"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Draw a Surprise Reason Card ♥</span>
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {REASONS_CARDS.map((reason, idx) => (
          <FlipCard
            key={reason.id}
            reason={reason}
            index={idx}
            onOpenSpotlight={(i) => setSpotlightIndex(i)}
          />
        ))}
      </div>

      <CardRevealModal
        index={spotlightIndex}
        onClose={() => setSpotlightIndex(null)}
        onChangeIndex={(next) => setSpotlightIndex(next)}
      />
    </section>
  );
}
