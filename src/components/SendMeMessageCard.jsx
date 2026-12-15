import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle2, Heart, Lock, Send, Sparkles } from "lucide-react";
import { MESSAGE_CARD_DATA, SITE_CONFIG } from "../data/memoriesData";
import { addReaction, addReply, loadActivity } from "../utils/activityStore";

export function SendMeMessageCard() {
  const [selectedMood, setSelectedMood] = useState(MESSAGE_CARD_DATA.moods[0]);
  const [senderName, setSenderName] = useState(SITE_CONFIG.friendName);
  const [messageText, setMessageText] = useState("");
  const [sentCard, setSentCard] = useState(null);
  const [activity, setActivity] = useState(loadActivity);

  useEffect(() => {
    const sync = () => setActivity(loadActivity());
    window.addEventListener("activity-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("activity-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const savedNotes = useMemo(
    () => activity.replies.filter((r) => r.targetType === "direct-message"),
    [activity.replies]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = messageText.trim();
    if (!trimmed) return;

    const fullReply = `[${selectedMood}] — ${trimmed} (from ${
      senderName.trim() || SITE_CONFIG.friendName
    })`;

    addReply({
      targetType: "direct-message",
      targetId: "birthday-reply-card",
      targetTitle: "Her Birthday Message Card",
      message: fullReply,
    });

    addReaction({
      targetType: "direct-message",
      targetId: "birthday-reply-card",
      targetTitle: "Mood on Reply Card",
      emoji: selectedMood.split(" ").pop() || "❤️",
    });

    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
    });

    setSentCard({
      mood: selectedMood,
      message: trimmed,
      from: senderName.trim() || SITE_CONFIG.friendName,
    });
    setMessageText("");
  };

  return (
    <section id="send-message" className="mx-auto max-w-lg px-4 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl border-2 border-red-200/90 bg-white/95 p-5 shadow-lg shadow-red-100/60 sm:p-6"
      >
        {/* Subtle thin top ribbon */}
        <div className="airmail-border absolute inset-x-0 top-0 h-1 opacity-85" />

        <AnimatePresence mode="wait">
          {sentCard ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="py-3 text-center"
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-sm">
                <CheckCircle2 className="h-5 w-5" />
              </div>

              <h3 className="font-display mt-3 text-2xl font-semibold text-[#2D1219]">
                Saved To My Heart ♥
              </h3>
              <p className="mt-0.5 text-xs font-medium text-red-500">
                {sentCard.mood}
              </p>

              <div className="mx-auto mt-3 rounded-2xl border border-red-100 bg-red-50/50 px-4 py-3 text-left">
                <p className="font-hand text-xl leading-snug text-[#2D1219]">
                  “{sentCard.message}”
                </p>
                <p className="font-script mt-1 text-right text-lg text-red-600">
                  — {sentCard.from} ♡
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSentCard(null)}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Sparkles className="h-3 w-3" />
                <span>Send Another</span>
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="pt-1"
            >
              {/* Compact Header */}
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide text-red-500 uppercase">
                    <Heart className="h-3 w-3 fill-red-500" />
                    {MESSAGE_CARD_DATA.eyebrow}
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[#2D1219] sm:text-3xl">
                    {MESSAGE_CARD_DATA.heading}
                  </h2>
                </div>
              </div>
              <p className="mt-0.5 text-xs text-[#6B3A46]">
                {MESSAGE_CARD_DATA.subtitle}
              </p>

              {/* Compact Mood Pills */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {MESSAGE_CARD_DATA.moods.map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setSelectedMood(mood)}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                      selectedMood === mood
                        ? "border-red-500 bg-red-500 text-white shadow-xs"
                        : "border-red-100 bg-red-50/40 text-[#5A2935] hover:border-red-300 hover:bg-red-50"
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>

              {/* Compact 2-Row Note Input */}
              <textarea
                id="bestie-message-input"
                rows={2}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={MESSAGE_CARD_DATA.placeholder}
                aria-label="Write a little note back"
                className="font-hand mt-3 w-full resize-none rounded-2xl border border-red-200 bg-red-50/25 px-3.5 py-2.5 text-xl leading-snug text-[#2D1219] placeholder-[#A87580] outline-none transition focus:border-red-400 focus:bg-white focus:ring-2 focus:ring-red-100"
              />

              {/* Compact Signature + Send Row */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-hand text-base text-[#7E4855]">From:</span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    aria-label="Your name"
                    className="font-hand w-28 rounded-full border border-red-200 bg-white px-3 py-1 text-base text-[#2D1219] outline-none focus:border-red-400 sm:w-32"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={!messageText.trim()}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send ♥</span>
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Permanently Saved Notes */}
        {savedNotes.length > 0 && !sentCard && (
          <div className="mt-4 border-t border-red-100 pt-3">
            <div className="mb-2 flex items-center gap-1 text-[10px] font-semibold tracking-wide text-red-500 uppercase">
              <Lock className="h-2.5 w-2.5" />
              <span>Saved Notes ({savedNotes.length})</span>
            </div>
            <div className="max-h-28 space-y-1.5 overflow-y-auto pr-1">
              {savedNotes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-red-100 bg-red-50/40 px-3 py-1.5 text-xs text-[#2D1219]"
                >
                  <span className="font-hand text-base leading-snug">
                    “{n.message}”
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
