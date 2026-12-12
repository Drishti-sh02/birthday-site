import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Flower2, Heart, Sparkles, X } from "lucide-react";
import { BOUQUET_DATA } from "../data/memoriesData";
import { addReaction, recordMilestone } from "../utils/activityStore";

export function BouquetModal({ isOpen, onClose }) {
  const [petals, setPetals] = useState([]);
  const [hugSent, setHugSent] = useState(false);

  const bloomPetals = () => {
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.55 },
      colors: ["#E11D48", "#BE123C", "#FFFFFF", "#FDA4AF", "#FFE4E6"],
    });

    const batch = Array.from({ length: 14 }).map((_, i) => ({
      id: `${Date.now()}-${i}-${Math.random()}`,
      left: 8 + Math.random() * 84,
      delay: Math.random() * 0.4,
      white: i % 2 === 0,
    }));
    setPetals((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setPetals((prev) => prev.slice(batch.length));
    }, 2400);
  };

  useEffect(() => {
    if (!isOpen) return;
    setHugSent(false);
    const t = setTimeout(bloomPetals, 280);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const handleSendBouquetLove = () => {
    setHugSent(true);
    addReaction({
      targetType: "bouquet",
      targetId: "forever-bouquet",
      targetTitle: BOUQUET_DATA.heading,
      emoji: "💐",
    });
    recordMilestone("bouquetOpenedAt");
    bloomPetals();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2D1219]/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Birthday pop-up bouquet"
        >
          {/* Floating petals & hearts */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            {petals.map((p) => (
              <motion.div
                key={p.id}
                style={{ left: `${p.left}%`, bottom: "12%" }}
                initial={{ y: 0, opacity: 0, scale: 0.5, rotate: 0 }}
                animate={{
                  y: -580,
                  opacity: [0, 1, 0.9, 0],
                  scale: [0.6, 1.2, 0.9],
                  rotate: [0, 45, -35],
                }}
                transition={{ duration: 2.3, delay: p.delay, ease: "easeOut" }}
                className="absolute"
              >
                <Heart
                  className={`h-5 w-5 ${
                    p.white
                      ? "fill-white text-red-300"
                      : "fill-red-500 text-red-600"
                  }`}
                />
              </motion.div>
            ))}
          </div>

          {/* 3D Pop-Up Bouquet Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", stiffness: 210, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="airmail-border relative my-auto w-full max-w-md rounded-[34px] p-[5px] shadow-2xl"
          >
            <div className="relative overflow-hidden rounded-[29px] bg-white p-6 text-center sm:p-8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bouquet popup"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 shadow-xs transition hover:bg-red-50"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-[11px] font-semibold text-red-600 uppercase">
                <Flower2 className="h-3.5 w-3.5" />
                {BOUQUET_DATA.tagTitle}
              </span>

              {/* Animated Blooming Red & White Rose Bouquet SVG */}
              <motion.div
                initial={{ scale: 0.4, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                transition={{ delay: 0.16, type: "spring", stiffness: 180, damping: 16 }}
                className="relative mx-auto mt-3 flex h-56 w-56 items-center justify-center"
              >
                <motion.svg
                  viewBox="0 0 240 240"
                  animate={{ rotate: [-1.5, 1.5, -1.5] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-full drop-shadow-md"
                  aria-hidden="true"
                >
                  {/* Soft backdrop glow */}
                  <circle cx="120" cy="100" r="82" fill="#FFF1F3" />

                  {/* Foliage leaves */}
                  <g fill="#4ADE80" fillOpacity="0.45" stroke="#15803D" strokeWidth="1.4">
                    <ellipse cx="64" cy="96" rx="22" ry="10" transform="rotate(-35 64 96)" />
                    <ellipse cx="176" cy="96" rx="22" ry="10" transform="rotate(35 176 96)" />
                    <ellipse cx="82" cy="60" rx="20" ry="9" transform="rotate(-55 82 60)" />
                    <ellipse cx="158" cy="60" rx="20" ry="9" transform="rotate(55 158 60)" />
                    <ellipse cx="120" cy="42" rx="10" ry="22" />
                  </g>

                  {/* Outer White Florist Paper Cone */}
                  <path
                    d="M52 108 L188 108 L138 220 L102 220 Z"
                    fill="#FFFFFF"
                    stroke="#E11D48"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Inner blush wrap tissue */}
                  <path
                    d="M66 108 L174 108 L134 195 L106 195 Z"
                    fill="#FFE4E8"
                  />

                  {/* White Peonies / Daisies */}
                  {[
                    { cx: 82, cy: 84, r: 19 },
                    { cx: 158, cy: 84, r: 19 },
                    { cx: 120, cy: 58, r: 20 },
                  ].map((fl, i) => (
                    <g key={i}>
                      <circle cx={fl.cx} cy={fl.cy} r={fl.r} fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.6" />
                      <circle cx={fl.cx - 6} cy={fl.cy - 4} r="7" fill="#FFF5F6" />
                      <circle cx={fl.cx + 6} cy={fl.cy - 4} r="7" fill="#FFF5F6" />
                      <circle cx={fl.cx} cy={fl.cy} r="5.5" fill="#FDE047" />
                    </g>
                  ))}

                  {/* Lush Crimson Red Roses */}
                  {[
                    { cx: 102, cy: 96, r: 24, main: "#E11D48", inner: "#9F1239" },
                    { cx: 138, cy: 96, r: 24, main: "#DC2626", inner: "#991B1B" },
                    { cx: 120, cy: 76, r: 25, main: "#F43F5E", inner: "#BE123C" },
                    { cx: 74, cy: 108, r: 18, main: "#E11D48", inner: "#881337" },
                    { cx: 166, cy: 108, r: 18, main: "#E11D48", inner: "#881337" },
                  ].map((rose, i) => (
                    <g key={i}>
                      <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill={rose.main} stroke="#FFFFFF" strokeWidth="1.5" />
                      <path
                        d={`M${rose.cx - rose.r * 0.48} ${rose.cy} C${rose.cx - rose.r * 0.4} ${rose.cy - rose.r * 0.55}, ${rose.cx + rose.r * 0.4} ${rose.cy - rose.r * 0.55}, ${rose.cx + rose.r * 0.48} ${rose.cy}`}
                        fill="none"
                        stroke={rose.inner}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M${rose.cx - rose.r * 0.25} ${rose.cy + rose.r * 0.12} C${rose.cx - rose.r * 0.1} ${rose.cy - rose.r * 0.25}, ${rose.cx + rose.r * 0.25} ${rose.cy - rose.r * 0.15}, ${rose.cx + rose.r * 0.15} ${rose.cy + rose.r * 0.25}`}
                        fill="none"
                        stroke="#FFE4E8"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}

                  {/* Tiny White Baby's Breath Dots */}
                  {[
                    [60, 74], [94, 54], [146, 54], [180, 74], [120, 108],
                  ].map(([bx, by], i) => (
                    <circle key={i} cx={bx} cy={by} r="3.2" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1" />
                  ))}

                  {/* Front White Paper Wrap Fold */}
                  <path
                    d="M70 124 L120 156 L170 124 L138 220 L102 220 Z"
                    fill="#FFFFFF"
                    stroke="#E11D48"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />

                  {/* Big Red Satin Bow on Bouquet */}
                  <g fill="#E11D48" stroke="#9F1239" strokeWidth="1">
                    <path d="M120 162 L92 146 L94 176 Z" />
                    <path d="M120 162 L148 146 L146 176 Z" />
                    <path d="M116 164 L104 202 L114 198 Z" />
                    <path d="M124 164 L136 202 L126 198 Z" />
                    <circle cx="120" cy="162" r="7" fill="#BE123C" stroke="#FFFFFF" strokeWidth="1.5" />
                  </g>
                </motion.svg>
              </motion.div>

              <h3 className="font-display mt-2 text-3xl font-semibold text-[#2D1219]">
                {BOUQUET_DATA.heading}
              </h3>

              <p className="mt-3 rounded-2xl border border-red-100 bg-red-50/50 p-4 text-sm leading-relaxed text-[#5A2935]">
                {BOUQUET_DATA.note}
              </p>

              <p className="font-hand mt-3 text-2xl text-red-600">
                {BOUQUET_DATA.signature}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSendBouquetLove}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:scale-105"
                >
                  <Heart className={`h-4 w-4 ${hugSent ? "fill-white" : ""}`} />
                  <span>{hugSent ? "Bouquet Loved ♥" : "Send Bouquet Hug ♥"}</span>
                </button>

                <button
                  type="button"
                  onClick={bloomPetals}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Bloom Petals</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
