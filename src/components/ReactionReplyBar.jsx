import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Heart, Send } from "lucide-react";
import { addReaction, addReply } from "../utils/activityStore";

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

  const handleEmoji = (emoji) => {
    setRecentEmoji(emoji);
    addReaction({ targetType, targetId, targetTitle, emoji });
    setSentNotice(`Reacted ${emoji}`);
    setTimeout(() => setSentNotice(null), 1800);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    addReply({ targetType, targetId, targetTitle, message: replyText });
    setReplyText("");
    setSentNotice("Reply saved with love ♥");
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

          {EMOJIS.map((emoji) => (
            <motion.button
              key={emoji}
              type="button"
              whileTap={{ scale: 1.3 }}
              whileHover={{ scale: 1.12 }}
              onClick={() => handleEmoji(emoji)}
              aria-label={`React with ${emoji}`}
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border text-sm transition ${
                recentEmoji === emoji
                  ? "border-red-400 bg-red-100 shadow-xs"
                  : "border-red-100 bg-white hover:border-red-300 hover:bg-red-50"
              }`}
            >
              {emoji}
            </motion.button>
          ))}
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
    </div>
  );
}
