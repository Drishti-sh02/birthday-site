import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle2, Heart, MailPlus, Send, Sparkles, Stamp } from "lucide-react";
import { MESSAGE_CARD_DATA, SITE_CONFIG } from "../data/memoriesData";
import { addReaction, addReply } from "../utils/activityStore";

export function SendMeMessageCard() {
  const [selectedMood, setSelectedMood] = useState(MESSAGE_CARD_DATA.moods[0]);
  const [senderName, setSenderName] = useState(SITE_CONFIG.friendName);
  const [messageText, setMessageText] = useState("");
  const [sentCard, setSentCard] = useState(null);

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
      particleCount: 65,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#E11D48", "#FFFFFF", "#FDA4AF", "#FFE4E6"],
    });

    setSentCard({
      mood: selectedMood,
      message: trimmed,
      from: senderName.trim() || SITE_CONFIG.friendName,
    });
    setMessageText("");
  };

  return (
    <section id="send-message" className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <MailPlus className="h-3.5 w-3.5" />
          <span>{MESSAGE_CARD_DATA.eyebrow}</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          {MESSAGE_CARD_DATA.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          {MESSAGE_CARD_DATA.subtitle}
        </p>
      </motion.div>

      {/* Postcard Frame */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.65 }}
        className="airmail-border rounded-[34px] p-[6px] shadow-2xl shadow-red-200/60"
      >
        <div className="stationery-paper relative overflow-hidden rounded-[28px] p-6 sm:p-10">
          {/* Classic vertical red notebook margin line */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-8 hidden w-[1.5px] bg-red-300/60 sm:block" />

          <AnimatePresence mode="wait">
            {sentCard ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="relative z-10 py-6 text-center sm:pl-4"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-red-100 bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-lg shadow-red-200">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <h3 className="font-display mt-4 text-3xl font-semibold text-[#2D1219]">
                  Sealed & Delivered To My Heart ♥
                </h3>
                <p className="mt-2 text-sm text-[#6B3A46]">
                  Mood: <span className="font-semibold text-red-600">{sentCard.mood}</span>
                </p>

                <div className="mx-auto mt-5 max-w-lg rounded-2xl border-2 border-red-200 bg-white/95 p-5 text-left shadow-sm">
                  <p className="font-hand text-2xl leading-relaxed text-[#2D1219]">
                    “{sentCard.message}”
                  </p>
                  <p className="font-script mt-3 text-right text-2xl text-red-600">
                    — {sentCard.from} ♡
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSentCard(null)}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-red-300 bg-white px-6 py-2.5 text-sm font-semibold text-red-600 shadow-xs transition hover:bg-red-500 hover:text-white"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Write Another Note</span>
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="relative z-10 sm:pl-6"
              >
                {/* Postcard Header with Stamp */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-red-200/70 pb-4">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.2em] text-red-500 uppercase">
                      To: {SITE_CONFIG.senderName}
                    </span>
                    <h3 className="font-hand mt-1 text-3xl font-bold text-[#2D1219]">
                      Dear Bestie, here’s a note back...
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed border-red-300 bg-red-50/90 text-red-600 shadow-xs">
                    <Stamp className="h-5 w-5" />
                    <span className="mt-0.5 text-[9px] font-bold uppercase">
                      Love Post
                    </span>
                  </div>
                </div>

                {/* Mood Selector Pills */}
                <div className="mt-5">
                  <span className="block text-xs font-semibold text-[#6B3A46]">
                    How are you feeling right now?
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {MESSAGE_CARD_DATA.moods.map((mood) => (
                      <button
                        key={mood}
                        type="button"
                        onClick={() => setSelectedMood(mood)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          selectedMood === mood
                            ? "border-red-500 bg-red-500 text-white shadow-sm"
                            : "border-red-200 bg-white text-[#5A2935] hover:border-red-300 hover:bg-red-50"
                        }`}
                      >
                        {mood}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="mt-5">
                  <label
                    htmlFor="bestie-message-input"
                    className="block text-xs font-semibold text-[#6B3A46]"
                  >
                    Your message for me
                  </label>
                  <textarea
                    id="bestie-message-input"
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={MESSAGE_CARD_DATA.placeholder}
                    className="font-hand mt-2 w-full rounded-2xl border-2 border-red-200 bg-white/95 p-4 text-2xl leading-snug text-[#2D1219] placeholder-[#A87580] outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
                  />
                </div>

                {/* Signature + Submit Row */}
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-hand text-xl text-[#6B3A46]">Signed:</span>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      aria-label="Your name"
                      className="font-hand w-44 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xl text-[#2D1219] outline-none focus:border-red-400"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={!messageText.trim()}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-500 via-rose-600 to-red-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Note To My Heart ♥</span>
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
