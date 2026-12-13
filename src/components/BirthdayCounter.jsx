import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Flower2,
  Heart,
  Infinity as InfinityIcon,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  BOUQUET_DATA,
  HAPPINESS_JAR_NOTES,
  SITE_CONFIG,
} from "../data/memoriesData";
import { recordMilestone } from "../utils/activityStore";

function computeFriendshipTime() {
  const now = new Date();
  const start = new Date(`${SITE_CONFIG.friendshipStartDate}T00:00:00`);
  const diffMs = Math.max(0, now.getTime() - start.getTime());

  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const years = Math.floor(totalDays / 365.25);

  const hoursToday = now.getHours();
  const minutesToday = now.getMinutes();
  const secondsToday = now.getSeconds();

  return {
    totalDays,
    totalHours,
    years,
    hoursToday,
    minutesToday,
    secondsToday,
  };
}

export function BirthdayCounter({ happinessTriggerRef, onOpenBouquet }) {
  const [time, setTime] = useState(computeFriendshipTime);
  const [noteIndex, setNoteIndex] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(computeFriendshipTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const revealHappiness = () => {
    let nextIdx = Math.floor(Math.random() * HAPPINESS_JAR_NOTES.length);
    if (HAPPINESS_JAR_NOTES.length > 1 && nextIdx === noteIndex) {
      nextIdx = (nextIdx + 1) % HAPPINESS_JAR_NOTES.length;
    }
    setNoteIndex(nextIdx);
    recordMilestone("happinessNotesTapped");
    confetti({
      particleCount: 35,
      spread: 65,
      origin: { y: 0.55 },
      colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
    });
  };

  if (happinessTriggerRef) {
    happinessTriggerRef.current = revealHappiness;
  }

  return (
    <section id="top" className="mx-auto max-w-5xl px-4 pt-10 pb-8 sm:pt-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-[34px] border border-red-200/80 bg-white/95 p-6 text-center shadow-xl shadow-red-100/70 backdrop-blur-md sm:p-11"
      >
        {/* Red-and-white top ribbon border */}
        <div className="airmail-border absolute inset-x-0 top-0 h-2 opacity-90" />

        <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-red-100/60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-rose-100/60 blur-2xl" />

        <div className="relative z-10 pt-1">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-red-600 uppercase whitespace-nowrap sm:px-4 sm:text-xs">
            <InfinityIcon className="h-4 w-4 shrink-0 text-red-500" />
            <span>
              {time.totalDays.toLocaleString()} Days of Us • Infinity Friendship
            </span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
            Happy Birthday, {SITE_CONFIG.friendName} ♡
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6B3A46] sm:text-base">
            <span className="font-semibold text-red-600">
              {time.totalDays.toLocaleString()} sunrises
            </span>
            ,{" "}
            <span className="font-semibold text-red-600">
              {time.totalHours.toLocaleString()}+ hours
            </span>
            , and one unbreakable bond—you are not just my best friend, you are home.
          </p>

          {/* Animated Infinity & Live Days Centerpiece */}
          <div className="mt-7 rounded-3xl border border-red-200/80 bg-gradient-to-br from-red-50/70 via-white to-rose-50/70 p-5 shadow-inner sm:p-7">
            <div className="flex flex-col items-center justify-center gap-3">
              {/* Glowing Infinity Emblem */}
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2 shadow-sm"
              >
                <InfinityIcon className="h-7 w-7 text-red-500 sm:h-8 sm:w-8" />
                <Heart className="h-4 w-4 fill-red-500 text-red-600" />
                <span className="font-hand text-xl font-bold text-red-600 sm:text-2xl">
                  Forever & Still Counting
                </span>
              </motion.div>

              {/* Big Hero Number: Days Till Date + Live Ticking Clock */}
              <div className="mt-2 flex flex-wrap items-baseline justify-center gap-2 sm:gap-3">
                <span className="font-display text-5xl font-bold tracking-tight text-red-600 sm:text-6xl">
                  {time.totalDays.toLocaleString()}
                </span>
                <span className="font-hand text-2xl font-semibold text-[#2D1219] sm:text-3xl">
                  days till date
                </span>
              </div>

              {/* Live Ticking Sub-Counter */}
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-red-100 bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#6B3A46] shadow-xs tabular-nums">
                <span className="text-red-600">{time.years}+ Years</span>
                <span>•</span>
                <span>
                  Today: {String(time.hoursToday).padStart(2, "0")}h{" "}
                  {String(time.minutesToday).padStart(2, "0")}m{" "}
                  {String(time.secondsToday).padStart(2, "0")}s
                </span>
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" />
              </div>
            </div>

            {/* 4 Overwhelming Keepsake Stat Cards */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { value: "∞", label: "Years Ahead Together" },
                { value: "10,000+", label: "Secrets & Giggles" },
                { value: "100%", label: "My Safe Place" },
                { value: "1 / 1", label: "Irreplaceable Soul" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-red-100 bg-white px-3 py-3.5 shadow-xs"
                >
                  <div className="font-display text-2xl font-bold text-red-600 sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#6B3A46]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Heartfelt Whisper Quote */}
            <p className="font-hand mx-auto mt-5 max-w-2xl text-xl leading-snug text-[#4A1E29] sm:text-2xl">
              “People come and go in seasons, but {time.totalDays.toLocaleString()} days later, you are still the very first person I want to tell everything to.”
            </p>
          </div>

          {/* Interactive Buttons */}
          <div className="mt-7 flex flex-col items-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <motion.button
                type="button"
                onClick={revealHappiness}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-red-300 bg-gradient-to-r from-red-500 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-red-200/70 transition hover:shadow-lg"
              >
                <Wand2 className="h-4 w-4" />
                <span>Tap for a little happiness</span>
                <Sparkles className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={onOpenBouquet}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-red-300 bg-white px-6 py-3 text-sm font-semibold text-red-600 shadow-sm transition hover:bg-red-50 hover:shadow-md"
              >
                <Flower2 className="h-4 w-4 text-red-500" />
                <span>{BOUQUET_DATA.buttonText}</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {noteIndex !== null && (
                <motion.div
                  key={noteIndex}
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4 max-w-md rounded-2xl border-2 border-red-200 bg-white px-5 py-4 shadow-md shadow-red-100/70"
                >
                  <div className="mb-1 flex justify-center">
                    <Heart className="h-4 w-4 fill-red-500 text-red-600" />
                  </div>
                  <p className="font-hand text-xl leading-snug text-[#2D1219]">
                    “{HAPPINESS_JAR_NOTES[noteIndex]}”
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
