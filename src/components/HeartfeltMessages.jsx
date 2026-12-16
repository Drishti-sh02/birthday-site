import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ArrowRight,
  Check,
  Heart,
  Lock,
  Mail,
  RotateCcw,
  Sparkles,
  Stamp,
  X,
} from "lucide-react";
import { HEARTFELT_MESSAGES } from "../data/memoriesData";
import { recordLetterOpened } from "../utils/activityStore";

function TypewriterText({ text }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      setDisplayed(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <div className="space-y-3">
      <p className="min-h-[128px] text-base leading-[32px] text-[#2D1219] sm:text-lg">
        {displayed}
        {!done && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.55, repeat: Infinity }}
            className="ml-0.5 inline-block h-5 w-0.5 bg-red-500 align-middle"
          />
        )}
      </p>

      {!done && (
        <button
          type="button"
          onClick={() => {
            setDisplayed(text);
            setDone(true);
          }}
          className="cursor-pointer text-xs font-semibold text-red-500 underline underline-offset-4 hover:text-red-600"
        >
          Show full message
        </button>
      )}
    </div>
  );
}

export function HeartfeltMessages() {
  const [openingId, setOpeningId] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [openedCount, setOpenedCount] = useState(0); // Highest sequential count opened (0..6)
  const [shakeId, setShakeId] = useState(null);
  const [lockedHintId, setLockedHintId] = useState(null);
  const [replayKey, setReplayKey] = useState(0);
  const [heartShower, setHeartShower] = useState([]);

  const activeMsg =
    activeIndex !== null ? HEARTFELT_MESSAGES[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  const triggerHeartBurst = () => {
    const batch = Array.from({ length: 12 }).map((_, i) => ({
      id: `${Date.now()}-${i}-${Math.random()}`,
      left: 10 + Math.random() * 80,
      delay: Math.random() * 0.35,
      white: i % 3 === 0,
    }));
    setHeartShower((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setHeartShower((prev) => prev.slice(batch.length));
    }, 2200);
  };

  const handleCardClick = (msg, idx) => {
    // Only allow opening letters that are unlocked (idx <= openedCount)
    if (idx > openedCount) {
      setShakeId(msg.id);
      setLockedHintId(msg.id);
      setTimeout(() => setShakeId(null), 450);
      setTimeout(() => setLockedHintId(null), 2000);
      return;
    }

    setOpeningId(msg.id);
    recordLetterOpened(msg);
    confetti({
      particleCount: 24,
      spread: 50,
      origin: { y: 0.6 },
      colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
    });

    setTimeout(() => {
      setActiveIndex(idx);
      setOpenedCount((prev) => Math.max(prev, idx + 1));
      setReplayKey((k) => k + 1);
      setOpeningId(null);
      triggerHeartBurst();
    }, 450);
  };

  const handleOpenNextFromModal = () => {
    if (activeIndex === null) return;
    const nextIdx = activeIndex + 1;
    if (nextIdx >= HEARTFELT_MESSAGES.length) return;
    const nextMsg = HEARTFELT_MESSAGES[nextIdx];
    recordLetterOpened(nextMsg);
    setOpenedCount((prev) => Math.max(prev, nextIdx + 1));
    setActiveIndex(nextIdx);
    setReplayKey((k) => k + 1);
    triggerHeartBurst();
  };

  return (
    <section id="messages" className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Mail className="h-3.5 w-3.5" />
          <span>Open One By One • {Math.min(openedCount, HEARTFELT_MESSAGES.length)} / {HEARTFELT_MESSAGES.length} Opened</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          Things I Don't Say Enough...
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          Six keepsake envelopes to unseal in order, one by one—start with #1 and unlock each next letter as you read.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {HEARTFELT_MESSAGES.map((msg, idx) => {
          const isOpening = openingId === msg.id;
          const isAlreadyRead = idx < openedCount;
          const isNextToOpen = idx === openedCount;
          const isLocked = idx > openedCount;
          const isShaking = shakeId === msg.id;

          return (
            <motion.button
              key={msg.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              animate={{
                x: isShaking ? [0, -7, 7, -5, 5, 0] : 0,
              }}
              transition={{ duration: 0.45, delay: isShaking ? 0 : idx * 0.06 }}
              whileHover={!isLocked ? { y: -6, scale: 1.02 } : undefined}
              whileTap={!isLocked ? { scale: 0.98 } : undefined}
              onClick={() => handleCardClick(msg, idx)}
              className={`group relative flex cursor-pointer flex-col items-center justify-between overflow-hidden rounded-3xl border p-6 pt-14 text-center transition ${
                isLocked
                  ? "border-red-100 bg-white/65 opacity-75 shadow-sm"
                  : isNextToOpen
                    ? `border-2 border-red-400 bg-gradient-to-br ${msg.accent} shadow-xl shadow-red-200/70 ring-4 ring-red-100/70`
                    : `border-red-200/80 bg-gradient-to-br ${msg.accent} shadow-lg shadow-red-100/60 hover:border-red-300 hover:shadow-xl`
              }`}
            >
              {/* Airmail red & white top trim */}
              <div
                className={`airmail-border absolute inset-x-0 top-0 h-1.5 ${
                  isLocked ? "opacity-35" : "opacity-85"
                }`}
              />

              {/* Animated Envelope Flap on Card */}
              <motion.div
                animate={isOpening ? { rotateX: 170 } : { rotateX: 0 }}
                transition={{ duration: 0.42 }}
                style={{
                  transformOrigin: "top center",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
                className="pointer-events-none absolute inset-x-0 top-1.5 h-16 bg-white/90 shadow-xs"
              />

              {/* Letter Number Badge */}
              <span className="absolute top-3.5 left-4 z-10 rounded-full border border-red-100 bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-red-500">
                #{idx + 1}
              </span>

              {/* Seal / Lock Icon */}
              <motion.div
                animate={
                  isOpening
                    ? { scale: 1.4, opacity: 0, rotate: 20 }
                    : isNextToOpen
                      ? { scale: [1, 1.08, 1] }
                      : { scale: 1, opacity: 1, rotate: 0 }
                }
                transition={
                  isNextToOpen
                    ? { duration: 1.8, repeat: Infinity }
                    : { duration: 0.35 }
                }
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white text-white shadow-md transition ${
                  isLocked
                    ? "bg-red-200 text-red-500 shadow-none"
                    : `${msg.sealColor} shadow-red-300/60 group-hover:scale-110`
                }`}
              >
                {isLocked ? (
                  <Lock className="h-4 w-4" />
                ) : isAlreadyRead ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Heart className="h-5 w-5 fill-white" />
                )}
              </motion.div>

              <div className="mt-5">
                <h3 className="font-display text-2xl font-semibold text-[#2D1219]">
                  {msg.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#7E4855]">
                  {lockedHintId === msg.id
                    ? `Open letter #${openedCount + 1} first! ♡`
                    : msg.subtitle}
                </p>
              </div>

              <span
                className={`mt-5 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold shadow-xs transition ${
                  isLocked
                    ? "border-red-100 bg-red-50/70 text-[#8C4E5B]"
                    : isNextToOpen
                      ? "border-red-500 bg-red-500 text-white"
                      : "border-red-200 bg-white text-red-600 group-hover:bg-red-500 group-hover:text-white"
                }`}
              >
                {isLocked ? (
                  <>
                    <Lock className="h-3 w-3" />
                    <span>Locked • Open #{openedCount + 1} Next</span>
                  </>
                ) : isAlreadyRead ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>Read Again</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3" />
                    <span>Break Seal & Open</span>
                  </>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Unique Unsealing Envelope & Sliding Stationery Letter Popup */}
      <AnimatePresence>
        {activeMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2D1219]/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeMsg.title}
          >
            {/* Interactive Bursting Hearts inside Backdrop */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              {heartShower.map((h) => (
                <motion.div
                  key={h.id}
                  style={{ left: `${h.left}%`, bottom: "10%" }}
                  initial={{ y: 0, opacity: 0, scale: 0.5 }}
                  animate={{ y: -520, opacity: [0, 1, 0.9, 0], scale: [0.6, 1.25, 0.9] }}
                  transition={{ duration: 2, delay: h.delay, ease: "easeOut" }}
                  className="absolute"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      h.white
                        ? "fill-white text-red-300"
                        : "fill-red-500 text-red-600"
                    }`}
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.92 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-lg"
            >
              {/* Unfolded Envelope Flap Behind Letter */}
              <motion.div
                initial={{ rotateX: 0, opacity: 0.4 }}
                animate={{ rotateX: 180, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                style={{ transformOrigin: "bottom center" }}
                className="mx-auto -mb-4 h-12 w-[88%] rounded-t-3xl border border-red-200 bg-gradient-to-b from-red-50 to-white shadow-sm"
              />

              {/* Sliding Crisp White Stationery Card */}
              <motion.div
                key={activeMsg.id}
                initial={{ y: 75, opacity: 0, scaleY: 0.7 }}
                animate={{ y: 0, opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="airmail-border relative overflow-hidden rounded-[28px] p-[5px] shadow-2xl"
              >
                <div className="stationery-paper relative rounded-[23px] p-6 sm:p-8">
                  {/* Classic red notebook margin line */}
                  <div className="pointer-events-none absolute top-0 bottom-0 left-7 hidden w-[1.5px] bg-red-300/60 sm:block" />

                  <div className="relative z-10 sm:pl-4">
                    {/* Top Stamp & Close Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-dashed border-red-300 bg-red-50 text-red-600 shadow-xs">
                          <Stamp className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase">
                            Letter #{activeIndex + 1} of {HEARTFELT_MESSAGES.length} ♡
                          </span>
                          <h3 className="font-display text-2xl font-semibold text-[#2D1219] sm:text-3xl">
                            {activeMsg.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveIndex(null)}
                        aria-label="Close message popup"
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 shadow-xs transition hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Decorative heart divider */}
                    <div className="my-4 flex items-center gap-2">
                      <div className="h-px flex-1 bg-red-200" />
                      <Heart className="h-3.5 w-3.5 fill-red-500 text-red-600" />
                      <div className="h-px flex-1 bg-red-200" />
                    </div>

                    {/* Letter Body with Typewriter */}
                    <div className="rounded-2xl bg-white/80 p-3 sm:p-4">
                      <TypewriterText
                        key={`${activeMsg.id}-${replayKey}`}
                        text={activeMsg.body}
                      />
                    </div>

                    {/* Action Bar */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-red-100 pt-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setReplayKey((k) => k + 1)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#6B3A46] hover:text-red-600"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Replay</span>
                        </button>

                        <button
                          type="button"
                          onClick={triggerHeartBurst}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                        >
                          <Heart className="h-3 w-3 fill-red-500" />
                          <span>Send Love</span>
                        </button>
                      </div>

                      {activeIndex < HEARTFELT_MESSAGES.length - 1 ? (
                        <button
                          type="button"
                          onClick={handleOpenNextFromModal}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                        >
                          <span>Open Letter #{activeIndex + 2}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveIndex(null)}
                          className="cursor-pointer rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                        >
                          Tuck Back In ♡
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Envelope Pocket Lip at Bottom */}
              <div className="relative -mt-3 mx-auto h-6 w-[94%] rounded-b-2xl border-x border-b border-red-200 bg-gradient-to-b from-red-50 to-white shadow-lg" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
