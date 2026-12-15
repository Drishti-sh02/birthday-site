import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Heart, Lock, Send } from "lucide-react";
import { addReaction, addReply, loadActivity } from "../utils/activityStore";

const EMOJIS = ["❤️", "🥹", "😂", "🫂", "🎀"];

export function ReactionReplyBar({
  targetType,
  targetId,
  targetTitle,
  placeholder = "Write a little reply back...",
  isLiked,
  onToggleLike,
  compact = false,
}) {
  const [replyText, setReplyText] = useState("");
  const [sentNotice, setSentNotice] = useState(null);
  const [recentEmoji, setRecentEmoji] = useState(null);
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

  const savedReplies = useMemo(
    () =>
      activity.replies.filter(
        (r) => r.targetType === targetType && r.targetId === targetId
      ),
    [activity.replies, targetType, targetId]
  );

  const emojiCounts = useMemo(() => {
    const counts = {};
    for (const rx of activity.reactions) {
      if (rx.targetType === targetType && rx.targetId === targetId) {
        counts[rx.emoji] = (counts[rx.emoji] || 0) + 1;
      }
    }
    return counts;
  }, [activity.reactions, targetType, targetId]);

  const handleEmoji = (emoji) => {
    setRecentEmoji(emoji);
    addReaction({ targetType, targetId, targetTitle, emoji });
    setSentNotice(`Saved ${emoji}`);
    setTimeout(() => setSentNotice(null), 1800);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    addReply({ targetType, targetId, targetTitle, message: replyText });
    setReplyText("");
    setSentNotice("Saved permanently ♥");
    setTimeout(() => setSentNotice(null), 2200);
  };

  return (
    <div
      className={`rounded-2xl border border-red-100 bg-red-50/45 ${
        compact ? "p-3" : "p-3.5 sm:p-4"
      }`}
    >
      {/* Emoji reactions + optional Like button */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {typeof onToggleLike === "function" && (
            <button
              type="button"
              onClick={onToggleLike}
              aria-label={isLiked ? "Unlike" : "Like"}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                isLiked
                  ? "border-red-500 bg-red-500 text-white shadow-xs"
                  : "border-red-200 bg-white text-red-600 hover:bg-red-50"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-white" : ""}`} />
              <span>{isLiked ? "Liked" : "Like"}</span>
            </button>
          )}

          {EMOJIS.map((emoji) => {
            const count = emojiCounts[emoji] || 0;
            return (
              <motion.button
                key={emoji}
                type="button"
                whileTap={{ scale: 1.25 }}
                whileHover={{ scale: 1.08 }}
                onClick={() => handleEmoji(emoji)}
                aria-label={`React with ${emoji}`}
                className={`inline-flex h-8 min-w-8 cursor-pointer items-center justify-center gap-1 rounded-full border px-2 text-sm transition ${
                  recentEmoji === emoji || count > 0
                    ? "border-red-300 bg-red-50 shadow-xs"
                    : "border-red-100 bg-white hover:border-red-300 hover:bg-red-50"
                }`}
              >
                <span>{emoji}</span>
                {count > 0 && (
                  <span className="text-[10px] font-bold text-red-600">
                    {count}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {sentNotice && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-red-600 shadow-xs"
            >
              <Check className="h-3 w-3" />
              {sentNotice}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Reply Input */}
      <form onSubmit={handleSendReply} className="mt-2.5 flex items-center gap-2">
        <input
          type="text"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder={placeholder}
          className="min-w-0 flex-1 rounded-full border border-red-200 bg-white px-3.5 py-2 text-xs text-[#2D1219] placeholder-[#9D6B76] outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100 sm:text-sm"
        />
        <button
          type="submit"
          disabled={!replyText.trim()}
          aria-label="Send reply"
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Send className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>

      {/* Permanently Saved Replies on this Post */}
      {savedReplies.length > 0 && (
        <div className="mt-2.5 space-y-1.5 border-t border-red-100 pt-2">
          <div className="flex items-center gap-1 text-[10px] font-semibold tracking-wide text-red-500 uppercase">
            <Lock className="h-2.5 w-2.5" />
            <span>Saved Replies ({savedReplies.length})</span>
          </div>
          <div className="max-h-28 space-y-1.5 overflow-y-auto pr-1">
            {savedReplies.map((r) => (
              <div
                key={r.id}
                className="rounded-xl border border-red-100 bg-white/95 px-3 py-1.5 text-xs text-[#2D1219] shadow-2xs"
              >
                <span className="font-hand text-base leading-snug">
                  “{r.message}”
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
