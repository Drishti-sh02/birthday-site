import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "../data/memoriesData";

export function OpeningScreen({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Celebratory red & white heart-inspired confetti burst
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#E11D48", "#DC2626", "#FFFFFF", "#FDA4AF", "#FFE4E6"],
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.7 },
        colors: ["#E11D48", "#FFFFFF", "#FB7185"],
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.7 },
        colors: ["#E11D48", "#FFFFFF", "#FB7185"],
      });
    }, 260);

    setTimeout(() => {
      onOpen();
    }, 1050);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-12 text-center"
    >
      {/* Soft radial ruby & white glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-red-200/45 via-white/80 to-rose-200/45 blur-3xl" />

      {/* Floating decorative red & white hearts */}
      {[
        { left: "15%", top: "20%", delay: 0, white: false },
        { left: "82%", top: "24%", delay: 0.8, white: true },
        { left: "20%", top: "76%", delay: 1.4, white: true },
        { left: "78%", top: "74%", delay: 0.4, white: false },
      ].map((pos, idx) => (
        <motion.div
          key={idx}
          style={{ left: pos.left, top: pos.top }}
          animate={{ y: [0, -14, 0], opacity: [0.5, 0.95, 0.5] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: pos.delay }}
          className="pointer-events-none absolute hidden sm:block"
        >
          <Heart
            className={`h-6 w-6 ${
              pos.white
                ? "fill-white text-red-400 drop-shadow-sm"
                : "fill-red-500 text-red-600 drop-shadow-sm"
            }`}
          />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-2xl"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-red-600 shadow-sm backdrop-blur-sm">
          <Heart className="h-3.5 w-3.5 fill-red-500 text-red-600" />
          <span>A Red & White Digital Memory Box</span>
        </div>

        <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-[#2D1219] sm:text-6xl">
          {SITE_CONFIG.openingHeading}
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#6B3A46] sm:text-lg">
          {SITE_CONFIG.openingSubtitle}
        </p>

        {/* Crisp White & Ruby Red Ribbon Envelope */}
        <div className="mt-10 flex justify-center">
          <motion.div
            onClick={handleOpenClick}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative h-48 w-72 cursor-pointer select-none sm:h-54 sm:w-84"
            role="button"
            tabIndex={0}
            aria-label="Open birthday envelope"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleOpenClick();
            }}
          >
            {/* Outer Envelope Air-Mail / Ribbon Back */}
            <div className="airmail-border absolute inset-0 rounded-2xl p-[4px] shadow-xl shadow-red-200/60">
              <div className="h-full w-full rounded-[13px] bg-white" />
            </div>

            {/* Peeking Inner Birthday Card (tucked cleanly inside until opening) */}
            <motion.div
              animate={
                isOpening
                  ? { y: -78, scale: 1.04, opacity: 1 }
                  : { y: 8, scale: 0.96, opacity: 0 }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-3 bottom-4 z-10 flex flex-col items-center justify-center rounded-xl border-2 border-red-200 bg-white p-4 shadow-md"
            >
              <Heart className="mb-1 h-4 w-4 fill-red-500 text-red-600" />
              <span className="font-hand text-2xl text-red-600">
                Made with love ♡
              </span>
              <span className="mt-1 text-xs font-semibold tracking-widest text-[#7E4855] uppercase">
                For {SITE_CONFIG.friendName}
              </span>
            </motion.div>

            {/* Envelope Front Pocket (crisp white with subtle rose tint) */}
            <div
              className="absolute inset-[4px] z-15 rounded-xl border border-red-100"
              style={{
                background:
                  "linear-gradient(155deg, #ffffff 0%, #fff4f5 60%, #ffe8ec 100%)",
                clipPath: "polygon(0 38%, 50% 72%, 100% 38%, 100% 100%, 0 100%)",
              }}
            />

            {/* Vertical Red Satin Ribbon */}
            <motion.div
              animate={isOpening ? { opacity: 0, scaleY: 0.4 } : { opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute top-[4px] bottom-[4px] left-1/2 z-16 w-4 -translate-x-1/2 bg-gradient-to-r from-red-500 via-red-600 to-red-500 opacity-90 shadow-xs"
            />

            {/* Envelope Top Flap */}
            <motion.div
              animate={isOpening ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 20 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              style={{
                transformOrigin: "top center",
                clipPath: "polygon(0 0, 100% 0, 50% 62%)",
              }}
              className="absolute inset-x-[4px] top-[4px] z-20 h-[calc(100%-8px)] rounded-t-xl border-t border-red-100 bg-gradient-to-b from-white to-[#FFF0F2] shadow-sm"
            />

            {/* Ruby Wax Heart Seal */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0, opacity: 0 }
                  : { scale: [1, 1.09, 1] }
              }
              transition={
                isOpening
                  ? { duration: 0.3 }
                  : { duration: 2.1, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute top-[52%] left-1/2 z-30 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-red-500 via-rose-600 to-red-700 text-white shadow-lg shadow-red-400/50"
            >
              <Heart className="h-5 w-5 fill-white" />
            </motion.div>
          </motion.div>
        </div>

        {/* Open Surprise Button */}
        <motion.button
          type="button"
          onClick={handleOpenClick}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          disabled={isOpening}
          className="mt-9 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-red-500 via-rose-600 to-red-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-red-300/60 transition hover:shadow-xl hover:shadow-red-400/60 disabled:opacity-80"
        >
          <Sparkles className="h-4 w-4" />
          <span>{isOpening ? "Unsealing Your Memories..." : SITE_CONFIG.openingButtonText}</span>
        </motion.button>

        <p className="mt-4 text-xs text-[#7E4855]">
          Tap the envelope or button — music plays softly ♪
        </p>
      </motion.div>
    </motion.section>
  );
}
