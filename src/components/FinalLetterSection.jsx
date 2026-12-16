import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Lock, PartyPopper, Sparkles, X } from "lucide-react";
import { FINAL_LETTER } from "../data/memoriesData";
import { recordMilestone } from "../utils/activityStore";

export function FinalLetterSection({ isLocked = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [extraHearts, setExtraHearts] = useState([]);
  const [shakeLocked, setShakeLocked] = useState(false);
  const [lockedHint, setLockedHint] = useState(false);

  const fireCelebrationConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { y: 0.65 },
      colors: ["#E11D48", "#DC2626", "#FFFFFF", "#FDA4AF", "#FFE4E6"],
    });
  };

  const spawnLoveBurst = () => {
    const batch = Array.from({ length: 14 }).map((_, i) => ({
      id: `${Date.now()}-${i}-${Math.random()}`,
      left: 8 + Math.random() * 84,
      delay: Math.random() * 0.35,
      white: i % 2 === 0,
    }));
    setExtraHearts((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setExtraHearts((prev) => prev.slice(batch.length));
    }, 2400);
  };

  const handleOpenLetter = () => {
    if (isLocked) {
      setShakeLocked(true);
      setLockedHint(true);
      setTimeout(() => setShakeLocked(false), 450);
      setTimeout(() => setLockedHint(false), 3000);
      document
        .getElementById("playlist-puzzle")
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setIsOpen(true);
    recordMilestone("openedFinalLetterAt");
    setTimeout(() => {
      fireCelebrationConfetti();
      spawnLoveBurst();
    }, 320);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <section id="final-letter" className="mx-auto max-w-4xl px-4 py-14 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-[36px] border border-red-200 bg-white/95 p-8 text-center shadow-xl shadow-red-100/70 sm:p-14"
      >
        <div className="airmail-border absolute inset-x-0 top-0 h-2 opacity-85" />
        <div className="pointer-events-none absolute -top-10 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-red-100/60 blur-3xl" />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold text-red-600 shadow-xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>The Final Keepsake</span>
          </span>

          <h2 className="font-display mt-4 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
            {FINAL_LETTER.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#6B3A46] sm:text-base">
            {isLocked
              ? "This final letter is sealed until you solve the photo puzzle and open our Spotify playlist above."
              : "I tucked the biggest letter right here at the end. Break the ruby seal and unfold it whenever you're ready."}
          </p>

          {/* Large White & Red Satin Ribbon Keepsake Envelope */}
          <div className="mt-9 flex justify-center">
            <motion.div
              animate={shakeLocked ? { x: [0, -8, 8, -6, 6, 0] } : undefined}
              whileHover={!isLocked ? { y: -6, scale: 1.03 } : undefined}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenLetter}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handleOpenLetter();
              }}
              className={`relative h-44 w-72 cursor-pointer sm:h-52 sm:w-88 ${
                isLocked ? "opacity-80" : ""
              }`}
            >
              <div className="airmail-border absolute inset-0 rounded-2xl p-[4px] shadow-xl shadow-red-200/60">
                <div className="h-full w-full rounded-[13px] bg-white" />
              </div>
              <div
                className="absolute inset-[4px] rounded-xl"
                style={{
                  background:
                    "linear-gradient(155deg, #ffffff 0%, #fff3f5 100%)",
                  clipPath: "polygon(0 35%, 50% 72%, 100% 35%, 100% 100%, 0 100%)",
                }}
              />
              {/* Red ribbon vertical */}
              <div className="pointer-events-none absolute top-[4px] bottom-[4px] left-1/2 w-4 -translate-x-1/2 bg-gradient-to-r from-red-500 via-red-600 to-red-500 opacity-90" />
              <div
                className="absolute inset-x-[4px] top-[4px] h-[calc(100%-8px)] rounded-t-xl border-t border-red-100 bg-gradient-to-b from-white to-[#FFF0F2]"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 60%)" }}
              />
              <div
                className={`absolute top-[55%] left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-white shadow-lg ${
                  isLocked
                    ? "bg-red-300 shadow-red-200"
                    : "bg-gradient-to-br from-red-500 via-rose-600 to-red-700 shadow-red-300/60"
                }`}
              >
                {isLocked ? (
                  <Lock className="h-5 w-5" />
                ) : (
                  <Heart className="h-6 w-6 fill-white" />
                )}
              </div>
            </motion.div>
          </div>

          <motion.button
            type="button"
            onClick={handleOpenLetter}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className={`mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-4 text-base font-semibold shadow-lg transition ${
              isLocked
                ? "border-2 border-red-200 bg-red-50 text-red-600 shadow-red-100 hover:bg-red-100"
                : "bg-gradient-to-r from-red-500 via-rose-600 to-red-600 text-white shadow-red-300/60 hover:shadow-xl"
            }`}
          >
            {isLocked && <Lock className="h-4 w-4" />}
            <span>
              {isLocked
                ? "Open Spotify Playlist Above to Unlock 🔒"
                : FINAL_LETTER.buttonText}
            </span>
          </motion.button>

          {lockedHint && (
            <p className="mt-3 text-xs font-semibold text-red-500">
              Solve the photo puzzle & open the Spotify playlist first! ♡
            </p>
          )}
        </div>
      </motion.div>

      {/* Grand Unfolding Red & White Stationery Letter Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2D1219]/75 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Final birthday letter"
          >
            {/* Floating red & white hearts on modal backdrop */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              {extraHearts.map((h) => (
                <motion.div
                  key={h.id}
                  style={{ left: `${h.left}%`, bottom: "6%" }}
                  initial={{ y: 0, opacity: 0, scale: 0.5 }}
                  animate={{ y: -650, opacity: [0, 1, 0.85, 0], scale: [0.6, 1.3, 0.9] }}
                  transition={{ duration: 2.3, delay: h.delay, ease: "easeOut" }}
                  className="absolute"
                >
                  <Heart
                    className={`h-6 w-6 ${
                      h.white
                        ? "fill-white text-red-300"
                        : "fill-red-500 text-red-600"
                    }`}
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scaleY: 0.2, y: 40 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.4, y: 24 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              onClick={(e) => e.stopPropagation()}
              className="airmail-border relative my-auto w-full max-w-2xl rounded-[32px] p-[6px] shadow-2xl"
            >
              <div className="stationery-paper relative max-h-[86vh] overflow-y-auto rounded-[26px] p-6 sm:p-10">
                {/* Classic red notebook margin line */}
                <div className="pointer-events-none absolute top-0 bottom-0 left-9 hidden w-[1.5px] bg-red-300/60 sm:block" />

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close letter"
                  className="sticky top-0 float-right z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 shadow-sm transition hover:bg-red-50"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative z-10 pr-2 sm:pl-6">
                  {/* Top Ruby Wax Seal Crest */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-red-200 bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-md">
                      <Heart className="h-5 w-5 fill-white" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-semibold text-red-600">
                      Birthday Keepsake Letter
                    </span>
                  </div>

                  <h3 className="font-hand mt-5 text-3xl font-bold text-[#2D1219] sm:text-4xl">
                    {FINAL_LETTER.salutation}
                  </h3>

                  <div className="font-hand mt-5 space-y-5 text-2xl leading-relaxed text-[#3D1A23] sm:text-[26px]">
                    {FINAL_LETTER.paragraphs.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}

                    <div className="rounded-2xl border-2 border-red-200 bg-red-50/75 p-5 text-[#2D1219] whitespace-pre-line shadow-xs">
                      {FINAL_LETTER.closingHighlight}
                    </div>
                  </div>

                  <p className="font-script mt-7 text-3xl whitespace-pre-line text-red-600 sm:text-4xl">
                    {FINAL_LETTER.signature}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-red-200/70 pt-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={fireCelebrationConfetti}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-105"
                      >
                        <PartyPopper className="h-4 w-4" />
                        <span>Celebrate Again 🎉</span>
                      </button>

                      <button
                        type="button"
                        onClick={spawnLoveBurst}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                      >
                        <Heart className="h-4 w-4 fill-red-500" />
                        <span>Send Extra Love</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="cursor-pointer rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-medium text-[#5A2935] transition hover:bg-red-50"
                    >
                      Fold Letter
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
