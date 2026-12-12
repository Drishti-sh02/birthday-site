import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Cake, CalendarHeart, Flower2, Heart, Sparkles, Wand2 } from "lucide-react";
import { BOUQUET_DATA, HAPPINESS_JAR_NOTES, SITE_CONFIG } from "../data/memoriesData";
import { recordMilestone } from "../utils/activityStore";

function computeTimeStatus() {
  const now = new Date();
  const target = new Date(`${SITE_CONFIG.birthdayDate}T00:00:00`);
  const start = new Date(`${SITE_CONFIG.friendshipStartDate}T00:00:00`);

  const friendshipDays = Math.max(
    1,
    Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  );

  const isTodayBirthday =
    now.getMonth() === target.getMonth() && now.getDate() === target.getDate();

  let nextBday = new Date(now.getFullYear(), target.getMonth(), target.getDate());
  if (!isTodayBirthday && nextBday < now) {
    nextBday = new Date(now.getFullYear() + 1, target.getMonth(), target.getDate());
  }

  const diffMs = Math.max(0, nextBday.getTime() - now.getTime());
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const seconds = Math.floor((diffMs / 1000) % 60);

  return { isTodayBirthday, days, hours, minutes, seconds, friendshipDays };
}

export function BirthdayCounter({ happinessTriggerRef, onOpenBouquet }) {
  const [status, setStatus] = useState(computeTimeStatus);
  const [noteIndex, setNoteIndex] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(computeTimeStatus());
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
      particleCount: 32,
      spread: 60,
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
        className="relative overflow-hidden rounded-[32px] border border-red-200/80 bg-white/90 p-6 text-center shadow-xl shadow-red-100/60 backdrop-blur-md sm:p-10"
      >
        {/* Red-and-white top ribbon border */}
        <div className="airmail-border absolute inset-x-0 top-0 h-1.5 opacity-80" />

        <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-red-100/60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-rose-100/60 blur-2xl" />

        <div className="relative z-10 pt-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-red-600 uppercase whitespace-nowrap sm:px-4 sm:text-xs">
            <Cake className="h-3.5 w-3.5 shrink-0" />
            <span>
              {status.isTodayBirthday
                ? "It's Your Birthday Day! ✨"
                : "Birthday Countdown"}
            </span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
            {status.isTodayBirthday
              ? `Happy Birthday, ${SITE_CONFIG.friendName} ♡`
              : "Counting Every Moment With You"}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6B3A46] sm:text-base">
            Scroll slowly through this little memory box—every photograph, reel, and note was gathered here just to remind you how loved you are.
          </p>

          {/* Live Counters */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {status.isTodayBirthday ? (
              <>
                <div className="rounded-2xl border border-red-200 bg-gradient-to-b from-red-50/70 to-white px-5 py-3.5 shadow-sm">
                  <div className="font-display text-2xl font-bold text-red-600 sm:text-3xl">
                    {status.friendshipDays.toLocaleString()}
                  </div>
                  <div className="mt-0.5 flex items-center justify-center gap-1 text-xs font-medium text-[#6B3A46]">
                    <CalendarHeart className="h-3.5 w-3.5 text-red-500" />
                    <span>Days of Friendship</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-red-200 bg-gradient-to-b from-white to-red-50/50 px-5 py-3.5 shadow-sm">
                  <div className="font-display text-2xl font-bold text-red-500 sm:text-3xl">
                    ∞
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#6B3A46]">
                    Inside Jokes & Memories
                  </div>
                </div>
                <div className="rounded-2xl border border-red-200 bg-gradient-to-b from-red-50/70 to-white px-5 py-3.5 shadow-sm">
                  <div className="font-display text-2xl font-bold text-red-600 sm:text-3xl">
                    100%
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#6B3A46]">
                    My Favourite Person
                  </div>
                </div>
              </>
            ) : (
              [
                { label: "Days", value: status.days },
                { label: "Hours", value: status.hours },
                { label: "Minutes", value: status.minutes },
                { label: "Seconds", value: status.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="min-w-[74px] rounded-2xl border border-red-200 bg-gradient-to-b from-red-50/70 to-white px-4 py-3 shadow-sm"
                >
                  <div className="font-display text-2xl font-bold text-red-600 sm:text-3xl">
                    {String(unit.value).padStart(2, "0")}
                  </div>
                  <div className="text-[11px] font-medium tracking-wide text-[#6B3A46] uppercase">
                    {unit.label}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Interactive "Tap for a little happiness" + Pop-Up Bouquet Buttons */}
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
