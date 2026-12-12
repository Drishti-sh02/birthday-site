import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "../data/memoriesData";

function PinterestBirthdayCake({ wished, onMakeWish }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.15 }}
      onClick={onMakeWish}
      role="button"
      tabIndex={0}
      aria-label="Tap birthday cake candles to make a wish"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onMakeWish();
      }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex cursor-pointer flex-col items-center select-none"
    >
      {/* Cute floating Pinterest wish pill */}
      <div className="mb-2 inline-flex items-center gap-1 rounded-full border border-red-200 bg-white/95 px-3 py-1 text-[11px] font-semibold text-red-600 shadow-xs">
        <Sparkles className="h-3 w-3 text-red-500" />
        <span>{wished ? "Wish made! ♡" : "Tap cake to make a wish ✨"}</span>
      </div>

      {/* Illustrated Coquette Lambeth Cake */}
      <div className="relative flex h-48 w-52 items-center justify-center rounded-3xl border border-red-100/90 bg-white/80 p-3 shadow-lg shadow-red-100/60 backdrop-blur-sm sm:h-54 sm:w-56">
        <svg
          viewBox="0 0 220 210"
          className="h-full w-full drop-shadow-sm"
          aria-hidden="true"
        >
          {/* Soft blush aura behind cake */}
          <circle cx="110" cy="112" r="78" fill="#FFF1F3" />

          {/* Pedestal cake stand */}
          <ellipse cx="110" cy="186" rx="52" ry="9" fill="#FFE4E8" stroke="#E11D48" strokeWidth="1.5" />
          <path d="M96 164 L124 164 L118 184 L102 184 Z" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
          <ellipse cx="110" cy="162" rx="76" ry="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.8" />

          {/* Bottom Tier (Crisp White + Scalloped Red Piping) */}
          <rect x="48" y="114" width="124" height="46" rx="10" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.8" />
          {/* Scalloped frosting swags */}
          <path
            d="M49 124 Q64 136 79 124 Q94 136 110 124 Q126 136 141 124 Q156 136 171 124"
            fill="none"
            stroke="#FB7185"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Tiny red bows on bottom tier */}
          <g fill="#E11D48">
            <circle cx="79" cy="142" r="2.6" />
            <path d="M79 142 L72 138 L72 146 Z M79 142 L86 138 L86 146 Z" />
            <circle cx="141" cy="142" r="2.6" />
            <path d="M141 142 L134 138 L134 146 Z M141 142 L148 138 L148 146 Z" />
            {/* Center tiny heart */}
            <path d="M110 148 C110 148 103 143 103 139 C103 136.8 105 135 107.2 135 C108.6 135 109.6 135.8 110 136.8 C110.4 135.8 111.4 135 112.8 135 C115 135 117 136.8 117 139 C117 143 110 148 110 148 Z" />
          </g>

          {/* Top Tier */}
          <rect x="68" y="76" width="84" height="38" rx="9" fill="#FFFDFD" stroke="#E11D48" strokeWidth="1.8" />
          {/* Cream piping rim */}
          <path
            d="M68 85 Q78 94 89 85 Q100 94 110 85 Q120 94 131 85 Q142 94 152 85"
            fill="#FFE4E8"
            stroke="#E11D48"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Coquette ribbon bow on top tier center */}
          <g fill="#E11D48">
            <circle cx="110" cy="100" r="3" />
            <path d="M110 100 L100 94 L100 106 Z M110 100 L120 94 L120 106 Z" />
            <path d="M108 102 L104 111 M112 102 L116 111" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Cherries on cake rim */}
          <circle cx="77" cy="74" r="5" fill="#E11D48" />
          <circle cx="75.5" cy="72.5" r="1.4" fill="#FFFFFF" />
          <circle cx="143" cy="74" r="5" fill="#E11D48" />
          <circle cx="141.5" cy="72.5" r="1.4" fill="#FFFFFF" />

          {/* 3 Striped Red & White Candles */}
          {[89, 110, 131].map((cx, i) => (
            <g key={cx}>
              <rect
                x={cx - 3.2}
                y={46 - (i === 1 ? 5 : 0)}
                width="6.4"
                height={30 + (i === 1 ? 5 : 0)}
                rx="2.5"
                fill="#FFFFFF"
                stroke="#E11D48"
                strokeWidth="1.5"
              />
              {/* Candy stripe */}
              <line
                x1={cx - 2.5}
                y1={56 - (i === 1 ? 3 : 0)}
                x2={cx + 2.5}
                y2={53 - (i === 1 ? 3 : 0)}
                stroke="#E11D48"
                strokeWidth="2"
              />
              <line
                x1={cx - 2.5}
                y1={66 - (i === 1 ? 3 : 0)}
                x2={cx + 2.5}
                y2={63 - (i === 1 ? 3 : 0)}
                stroke="#E11D48"
                strokeWidth="2"
              />
              {/* Wick */}
              <line
                x1={cx}
                y1={46 - (i === 1 ? 5 : 0)}
                x2={cx}
                y2={41 - (i === 1 ? 5 : 0)}
                stroke="#6B3A46"
                strokeWidth="1.3"
              />
            </g>
          ))}
        </svg>

        {/* Animated Candle Flames / Smoke Puffs */}
        <AnimatePresence mode="wait">
          {!wished ? (
            <div className="pointer-events-none absolute inset-0">
              {[
                { left: "40.5%", top: "13%" },
                { left: "49.5%", top: "10.5%" },
                { left: "58.5%", top: "13%" },
              ].map((pos, idx) => (
                <motion.div
                  key={idx}
                  style={{ left: pos.left, top: pos.top }}
                  animate={{
                    scale: [1, 1.18, 0.95, 1.12, 1],
                    rotate: [-4, 5, -3, 4, -4],
                    opacity: [0.9, 1, 0.85, 1],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: idx * 0.18,
                  }}
                  className="absolute -translate-x-1/2"
                >
                  <div className="h-4 w-2.5 rounded-full bg-gradient-to-t from-amber-500 via-amber-300 to-yellow-100 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0.9, y: 0 }}
              animate={{ opacity: 0, y: -18 }}
              transition={{ duration: 1.4 }}
              className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 text-xs font-hand text-red-500"
            >
              ✨ puff ✨
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function OpeningScreen({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);
  const [wished, setWished] = useState(false);

  const handleMakeWish = () => {
    if (!wished) {
      setWished(true);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.45 },
        colors: ["#E11D48", "#FFFFFF", "#FDE68A", "#FDA4AF"],
      });
    } else {
      confetti({
        particleCount: 20,
        spread: 45,
        origin: { y: 0.45 },
        colors: ["#E11D48", "#FFFFFF"],
      });
    }
  };

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);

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
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-10 text-center"
    >
      {/* Soft radial ruby & white glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-red-200/45 via-white/80 to-rose-200/45 blur-3xl" />

      {/* Floating decorative red & white hearts */}
      {[
        { left: "12%", top: "18%", delay: 0, white: false },
        { left: "84%", top: "22%", delay: 0.8, white: true },
        { left: "16%", top: "78%", delay: 1.4, white: true },
        { left: "82%", top: "76%", delay: 0.4, white: false },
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
        className="relative z-10 w-full max-w-3xl"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-200 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-red-600 shadow-sm backdrop-blur-sm">
          <Heart className="h-3.5 w-3.5 fill-red-500 text-red-600" />
          <span>A Red & White Digital Memory Box</span>
        </div>

        <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-[#2D1219] sm:text-6xl">
          {SITE_CONFIG.openingHeading}
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#6B3A46] sm:text-lg">
          {SITE_CONFIG.openingSubtitle}
        </p>

        {/* Pinterest Birthday Cake + Red & White Ribbon Envelope */}
        <div className="mt-8 flex flex-col items-center justify-center gap-7 sm:flex-row sm:items-end sm:gap-10">
          <PinterestBirthdayCake wished={wished} onMakeWish={handleMakeWish} />

          <motion.div
            onClick={handleOpenClick}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative h-48 w-72 cursor-pointer select-none sm:h-54 sm:w-80"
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

            {/* Peeking Inner Birthday Card */}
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

            {/* Envelope Front Pocket */}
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
          className="mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-red-500 via-rose-600 to-red-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-red-300/60 transition hover:shadow-xl hover:shadow-red-400/60 disabled:opacity-80"
        >
          <Sparkles className="h-4 w-4" />
          <span>{isOpening ? "Unsealing Your Memories..." : SITE_CONFIG.openingButtonText}</span>
        </motion.button>

        <p className="mt-3 text-xs text-[#7E4855]">
          Make a wish on the cake, then tap the envelope — music plays softly ♪
        </p>
      </motion.div>
    </motion.section>
  );
}
