import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Mail, RotateCcw, Sparkles, Stamp, X } from "lucide-react";
import { HEARTFELT_MESSAGES } from "../data/memoriesData";
import { recordLetterOpened } from "../utils/activityStore";
import { ReactionReplyBar } from "./ReactionReplyBar";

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
  const [activeMsg, setActiveMsg] = useState(null);
  const [replayKey, setReplayKey] = useState(0);
  const [heartShower, setHeartShower] = useState([]);

  useEffect(() => {
    if (!activeMsg) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveMsg(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeMsg]);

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

  const handleOpenEnvelope = (msg) => {
    setOpeningId(msg.id);
    recordLetterOpened(msg);
    confetti({
      particleCount: 24,
      spread: 50,
      origin: { y: 0.6 },
      colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
    });

    setTimeout(() => {
      setActiveMsg(msg);
      setReplayKey((k) => k + 1);
      setOpeningId(null);
      triggerHeartBurst();
    }, 450);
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
          <span>Open When You Need Me</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          Things I Don't Say Enough...
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          Six keepsake envelopes sealed in red & white—tap any one to break the wax seal and pull out your letter.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {HEARTFELT_MESSAGES.map((msg, idx) => {
          const isOpening = openingId === msg.id;
          return (
            <motion.button
              key={msg.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleOpenEnvelope(msg)}
              className={`group relative flex cursor-pointer flex-col items-center justify-between overflow-hidden rounded-3xl border border-red-200/80 bg-gradient-to-br ${msg.accent} p-6 pt-14 text-center shadow-lg shadow-red-100/60 transition hover:border-red-300 hover:shadow-xl`}
            >
              {/* Airmail red & white top trim */}
              <div className="airmail-border absolute inset-x-0 top-0 h-1.5 opacity-85" />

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

              {/* Red Wax Seal */}
              <motion.div
                animate={
                  isOpening
                    ? { scale: 1.4, opacity: 0, rotate: 20 }
                    : { scale: 1, opacity: 1, rotate: 0 }
                }
                transition={{ duration: 0.35 }}
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white ${msg.sealColor} text-white shadow-md shadow-red-300/60 transition group-hover:scale-110`}
              >
                <Heart className="h-5 w-5 fill-white" />
              </motion.div>

              <div className="mt-5">
                <h3 className="font-display text-2xl font-semibold text-[#2D1219]">
                  {msg.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#7E4855]">
                  {msg.subtitle}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-semibold text-red-600 shadow-xs transition group-hover:bg-red-500 group-hover:text-white">
                <Sparkles className="h-3 w-3" />
                Break Seal & Open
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
            onClick={() => setActiveMsg(null)}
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
                initial={{ y: 75, opacity: 0, scaleY: 0.7 }}
                animate={{ y: 0, opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="airmail-border relative overflow-hidden rounded-[28px] p-[5px] shadow-2xl"
              >
                <div className="stationery-paper relative rounded-[23px] p-6 sm:p-8">
                  {/* Classic red notebook margin line */}
                  <div className="pointer-events-none absolute top-0 bottom-0 left-7 hidden w-[1.5px] bg-red-300/60 sm:block" />

                  {/* Ambient rising mini hearts */}
                  {[
                    { left: "14%", delay: 0 },
                    { left: "48%", delay: 1.1 },
                    { left: "82%", delay: 0.6 },
                  ].map((h, i) => (
                    <motion.div
                      key={i}
                      style={{ left: h.left, bottom: "18px" }}
                      animate={{
                        y: [0, -140],
                        opacity: [0, 0.65, 0],
                        scale: [0.7, 1.1, 0.8],
                      }}
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        delay: h.delay,
                        ease: "easeOut",
                      }}
                      className="pointer-events-none absolute"
                    >
                      <Heart className="h-4 w-4 fill-red-400/50 text-red-400" />
                    </motion.div>
                  ))}

                  <div className="relative z-10 sm:pl-4">
                    {/* Top Stamp & Close Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-dashed border-red-300 bg-red-50 text-red-600 shadow-xs">
                          <Stamp className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase">
                            Special Delivery ♡
                          </span>
                          <h3 className="font-display text-2xl font-semibold text-[#2D1219] sm:text-3xl">
                            {activeMsg.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveMsg(null)}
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

                    <div className="mt-4">
                      <ReactionReplyBar
                        targetType="envelope"
                        targetId={activeMsg.id}
                        targetTitle={activeMsg.title}
                        placeholder="Write a reply back to this letter..."
                        compact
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

                      <button
                        type="button"
                        onClick={() => setActiveMsg(null)}
                        className="cursor-pointer rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                      >
                        Tuck Back In ♡
                      </button>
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
