import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Check,
  Heart,
  Pencil,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { MESSAGE_CARD_DATA, SITE_CONFIG } from "../data/memoriesData";
import {
  addReply,
  deleteReply,
  loadActivity,
  updateReply,
} from "../utils/activityStore";

export function SendMeMessageCard() {
  const [selectedMood, setSelectedMood] = useState(MESSAGE_CARD_DATA.moods[0]);
  const [senderName, setSenderName] = useState(SITE_CONFIG.friendName);
  const [messageText, setMessageText] = useState("");
  const [activity, setActivity] = useState(loadActivity);

  // Inline edit state for saved notes
  const [editingId, setEditingId] = useState(null);
  const [editMood, setEditMood] = useState(MESSAGE_CARD_DATA.moods[0]);
  const [editText, setEditText] = useState("");
  const [editAuthor, setEditAuthor] = useState(SITE_CONFIG.friendName);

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

    addReply({
      targetType: "direct-message",
      targetId: "birthday-reply-card",
      targetTitle: "Her Birthday Message Card",
      message: trimmed,
      mood: selectedMood,
      author: senderName.trim() || SITE_CONFIG.friendName,
    });

    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
    });

    setMessageText("");
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditMood(note.mood || MESSAGE_CARD_DATA.moods[0]);
    setEditText(note.message);
    setEditAuthor(note.author || SITE_CONFIG.friendName);
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;
    updateReply(id, {
      message: editText,
      mood: editMood,
      author: editAuthor.trim() || SITE_CONFIG.friendName,
    });
    setEditingId(null);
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
        <div className="airmail-border absolute inset-x-0 top-0 h-1 opacity-85" />

        {/* Write New Note Form */}
        <form onSubmit={handleSubmit} className="pt-1">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide text-red-500 uppercase">
            <Heart className="h-3 w-3 fill-red-500" />
            {MESSAGE_CARD_DATA.eyebrow}
          </span>
          <h2 className="font-display text-2xl font-semibold text-[#2D1219] sm:text-3xl">
            {MESSAGE_CARD_DATA.heading}
          </h2>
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

          <textarea
            id="bestie-message-input"
            rows={2}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={MESSAGE_CARD_DATA.placeholder}
            aria-label="Write a little note back"
            className="font-hand mt-3 w-full resize-none rounded-2xl border border-red-200 bg-red-50/25 px-3.5 py-2.5 text-xl leading-snug text-[#2D1219] placeholder-[#A87580] outline-none transition focus:border-red-400 focus:bg-white focus:ring-2 focus:ring-red-100"
          />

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
              <span>Save Note ♥</span>
            </motion.button>
          </div>
        </form>

        {/* Saved Notes Right Here (Editable & Deletable, Persists on Refresh) */}
        {savedNotes.length > 0 && (
          <div className="mt-5 border-t border-red-100 pt-4">
            <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold tracking-wide text-red-500 uppercase">
              <span>Your Saved Notes ({savedNotes.length}) ♥</span>
              <span className="text-[10px] font-normal text-[#8C4E5B] normal-case">
                Saved automatically
              </span>
            </div>

            <div className="space-y-2.5">
              {savedNotes.map((note) => {
                const isEditing = editingId === note.id;
                return (
                  <div
                    key={note.id}
                    className="rounded-2xl border border-red-100 bg-red-50/40 p-3.5"
                  >
                    {isEditing ? (
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap gap-1">
                          {MESSAGE_CARD_DATA.moods.map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setEditMood(m)}
                              className={`cursor-pointer rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                                editMood === m
                                  ? "border-red-500 bg-red-500 text-white"
                                  : "border-red-200 bg-white text-[#5A2935]"
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>

                        <textarea
                          rows={2}
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          aria-label="Edit saved note"
                          className="font-hand w-full resize-none rounded-xl border border-red-200 bg-white px-3 py-2 text-lg leading-snug text-[#2D1219] outline-none focus:border-red-400"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <input
                            type="text"
                            value={editAuthor}
                            onChange={(e) => setEditAuthor(e.target.value)}
                            aria-label="Edit signed name"
                            className="font-hand w-28 rounded-full border border-red-200 bg-white px-3 py-0.5 text-base text-[#2D1219] outline-none"
                          />
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-red-200 bg-white px-3 py-1 text-[11px] font-semibold text-[#5A2935]"
                            >
                              <X className="h-3 w-3" />
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEdit(note.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-red-500 px-3 py-1 text-[11px] font-semibold text-white"
                            >
                              <Check className="h-3 w-3" />
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-red-600 shadow-2xs">
                            {note.mood || "Loved ❤️"}
                            {note.updatedAt ? " • edited" : ""}
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => startEdit(note)}
                              aria-label="Edit note"
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-red-100 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5A2935] transition hover:border-red-300 hover:text-red-600"
                            >
                              <Pencil className="h-3 w-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteReply(note.id)}
                              aria-label="Delete note"
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-red-100 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-red-500 transition hover:border-red-300 hover:bg-red-50"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>

                        <p className="font-hand mt-2 text-xl leading-snug text-[#2D1219]">
                          “{note.message}”
                        </p>
                        {note.author && (
                          <p className="font-script mt-0.5 text-right text-base text-red-600">
                            — {note.author} ♡
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
