import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Laugh,
  Lock,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { REASONS_CARDS } from "../data/memoriesData";
import { recordReasonFlipped } from "../utils/activityStore";
import { ReactionReplyBar } from "./ReactionReplyBar";

const BONUS_MASTER_CARD = {
  id: "r-bonus",
  number: "07 ★",
  title: "Bonus Secret: You Are Stuck With Me Forever.",
  detail:
    "Congratulations on unlocking all 6 cards! Official rule: no matter how old we get, we are still going to act like 12-year-olds laughing at nothing, taking terrible selfies, and hyping each other up for the next 7,035+ days.",
};

// Cute, funny & emotional per-card game prompts
const CARD_GAME_META = {
  "r-1": {
    vibe: "😂 Funny",
    clue: "Warning: contains certified chaotic energy.",
    mode: "multitap",
    requiredTaps: 3,
    cta: "Tap 3× to catch the giggle!",
    tapMessages: ["Hehe... 1/3 😂", "Almost there... 2/3!"],
  },
  "r-2": {
    vibe: "🥹 Emotional",
    clue: "Who decodes your 4-minute chaotic voice notes?",
    mode: "quiz",
    wrongLabel: "Google Translate 🤖",
    wrongFeedback: "Nope 😂 try again!",
    rightLabel: "Always you ♡",
  },
  "r-3": {
    vibe: "🎀 Cute",
    clue: "Even a boring grocery run turns iconic.",
    mode: "tap",
    cta: "Pop the memory bubble 🫧",
  },
  "r-4": {
    vibe: "💀 Real Talk",
    clue: "Pop quiz: How long is a ‘quick 5 min’ 1 AM call?",
    mode: "quiz",
    wrongLabel: "Actually 5 mins 😇",
    wrongFeedback: "Biggest lie ever 😂",
    rightLabel: "3 hours minimum 💀",
  },
  "r-5": {
    vibe: "🫂 Comfort",
    clue: "Emergency pocket hug sealed inside.",
    mode: "multitap",
    requiredTaps: 2,
    cta: "Double-tap for a hug 💗",
    tapMessages: ["Squeeze tighter... 1/2!"],
  },
  "r-6": {
    vibe: "✨ Heart",
    clue: "Final mystery card — handle with tissues nearby.",
    mode: "multitap",
    requiredTaps: 3,
    cta: "Tap 3× to break the ruby lock 🔒",
    tapMessages: ["Crack 1/3 ✨", "Almost open... 2/3!"],
  },
};

function GameReasonCard({
  reason,
  index,
  isUnlocked,
  onUnlock,
  onOpenSpotlight,
}) {
  const [taps, setTaps] = useState(0);
  const [wrongShake, setWrongShake] = useState(false);
  const [wrongMsg, setWrongMsg] = useState("");
  const [showBack, setShowBack] = useState(false);

  const meta = CARD_GAME_META[reason.id] || {
    vibe: "♡ Special",
    clue: "Tap to reveal a secret reason.",
    mode: "tap",
    cta: "Tap to reveal ♥",
  };

  useEffect(() => {
    setShowBack(isUnlocked);
    if (!isUnlocked) {
      setTaps(0);
      setWrongMsg("");
    }
  }, [isUnlocked]);

  const triggerUnlock = () => {
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
    });
    onUnlock(reason);
    setShowBack(true);
  };

  const handleFrontAction = () => {
    if (isUnlocked) {
      setShowBack((prev) => !prev);
      return;
    }

    if (meta.mode === "multitap") {
      const next = taps + 1;
      if (next >= meta.requiredTaps) {
        setTaps(next);
        triggerUnlock();
      } else {
        setTaps(next);
      }
    } else if (meta.mode === "tap") {
      triggerUnlock();
    }
  };

  const handleWrongChoice = (e) => {
    e.stopPropagation();
    setWrongShake(true);
    setWrongMsg(meta.wrongFeedback || "Nice try 😂");
    setTimeout(() => setWrongShake(false), 450);
  };

  const handleRightChoice = (e) => {
    e.stopPropagation();
    triggerUnlock();
  };

  const tapStatusText =
    meta.mode === "multitap" && taps > 0 && !isUnlocked
      ? meta.tapMessages?.[taps - 1] || `${taps}/${meta.requiredTaps}`
      : meta.cta;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="perspective-1000 h-68 w-full select-none sm:h-72"
    >
      <motion.div
        animate={{
          rotateY: showBack ? 180 : 0,
          x: wrongShake ? [0, -8, 8, -6, 6, 0] : 0,
        }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="transform-style-3d relative h-full w-full"
      >
        {/* Front Face: Interactive Game Challenge */}
        <div
          onClick={meta.mode !== "quiz" ? handleFrontAction : undefined}
          role={meta.mode !== "quiz" ? "button" : undefined}
          tabIndex={meta.mode !== "quiz" ? 0 : undefined}
          onKeyDown={(e) => {
            if (meta.mode !== "quiz" && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              handleFrontAction();
            }
          }}
          className={`backface-hidden gingham-red absolute inset-0 rounded-3xl border-2 border-red-200 p-2.5 shadow-lg shadow-red-100/60 transition hover:border-red-300 ${
            meta.mode !== "quiz" ? "cursor-pointer" : ""
          }`}
        >
          <div className="flex h-full w-full flex-col items-center justify-between rounded-2xl border border-red-100 bg-white/95 p-4 text-center">
            <div className="flex w-full items-center justify-between">
              <span className="font-hand text-2xl font-bold text-red-500">
                #{reason.number}
              </span>
              <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-600">
                {meta.vibe}
              </span>
            </div>

            <div className="my-auto px-1">
              <motion.div
                animate={
                  taps > 0 && !isUnlocked
                    ? { scale: [1, 1.25, 1], rotate: [0, -8, 8, 0] }
                    : {}
                }
                transition={{ duration: 0.3 }}
                className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-500 shadow-xs"
              >
                {meta.mode === "quiz" ? (
                  <Laugh className="h-5 w-5" />
                ) : meta.requiredTaps === 3 && reason.id === "r-6" ? (
                  <Lock className="h-5 w-5" />
                ) : (
                  <Heart className="h-5 w-5 fill-red-500" />
                )}
              </motion.div>

              <p className="text-sm font-semibold leading-snug text-[#2D1219]">
                {meta.clue}
              </p>

              {wrongMsg && (
                <p className="mt-1.5 text-xs font-bold text-red-500">
                  {wrongMsg}
                </p>
              )}
            </div>

            {meta.mode === "quiz" ? (
              <div className="flex w-full flex-col gap-1.5">
                <button
                  type="button"
                  onClick={handleWrongChoice}
                  className="w-full cursor-pointer rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#5A2935] transition hover:bg-red-50"
                >
                  {meta.wrongLabel}
                </button>
                <button
                  type="button"
                  onClick={handleRightChoice}
                  className="w-full cursor-pointer rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                >
                  {meta.rightLabel}
                </button>
              </div>
            ) : (
              <div className="w-full">
                {meta.mode === "multitap" && (
                  <div className="mb-2 flex justify-center gap-1.5">
                    {Array.from({ length: meta.requiredTaps }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-2 w-6 rounded-full transition-all ${
                          i < taps ? "bg-red-500" : "bg-red-100"
                        }`}
                      />
                    ))}
                  </div>
                )}
                <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 border border-red-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{tapStatusText}</span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Back Face: Rich Ruby Velvet Reveal */}
        <div
          onClick={() => setShowBack(false)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setShowBack(false);
            }
          }}
          className="backface-hidden rotate-y-180 absolute inset-0 flex cursor-pointer flex-col items-center justify-between rounded-3xl border-2 border-white bg-gradient-to-br from-red-500 via-rose-600 to-red-700 p-5 text-center text-white shadow-xl shadow-red-300/60"
        >
          <div className="flex w-full items-center justify-between text-[11px] font-semibold tracking-wider text-white/90 uppercase">
            <span>#{reason.number} • {meta.vibe}</span>
            <Heart className="h-3.5 w-3.5 fill-white" />
          </div>

          <div className="my-auto px-1">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              {reason.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-red-50 sm:text-sm">
              {reason.detail}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenSpotlight(reason);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-semibold text-red-600 shadow-sm transition hover:scale-105"
          >
            <Sparkles className="h-3 w-3" />
            <span>Pop-Out Keepsake</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CardRevealModal({ cards, activeCard, onClose, onSelectCard }) {
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  useEffect(() => {
    if (!activeCard) return;
    setIsCardFlipped(false);
    const t = setTimeout(() => {
      setIsCardFlipped(true);
      confetti({
        particleCount: 32,
        spread: 60,
        origin: { y: 0.55 },
        colors: ["#E11D48", "#FFFFFF", "#FDA4AF"],
      });
    }, 340);
    return () => clearTimeout(t);
  }, [activeCard]);

  const currentIdx = activeCard
    ? cards.findIndex((c) => c.id === activeCard.id)
    : -1;

  useEffect(() => {
    if (!activeCard) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && currentIdx >= 0) {
        onSelectCard(cards[(currentIdx + 1) % cards.length]);
      }
      if (e.key === "ArrowLeft" && currentIdx >= 0) {
        onSelectCard(cards[(currentIdx - 1 + cards.length) % cards.length]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCard, currentIdx, cards, onClose, onSelectCard]);

  const drawRandom = () => {
    const pool = cards.filter((c) => c.id !== activeCard?.id);
    const pick = pool[Math.floor(Math.random() * pool.length)] || cards[0];
    onSelectCard(pick);
  };

  return (
    <AnimatePresence>
      {activeCard && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2D1219]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Keepsake reason card reveal"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto flex w-full max-w-md flex-col items-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close card reveal popup"
              className="mb-3 ml-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-lg transition hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            {/* 3D Mid-Air Spinning Collector Card */}
            <div className="perspective-1000 h-[360px] w-full max-w-[330px] sm:h-[390px]">
              <motion.div
                key={activeCard.id}
                initial={{ scale: 0.72, y: 40, rotateY: 0 }}
                animate={{
                  scale: 1,
                  y: 0,
                  rotateY: isCardFlipped ? 180 : 0,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setIsCardFlipped((f) => !f)}
                className="transform-style-3d relative h-full w-full cursor-pointer"
              >
                {/* Face-Down Ruby Deck Back */}
                <div className="backface-hidden absolute inset-0 rounded-[32px] border-4 border-white bg-gradient-to-br from-red-600 via-rose-600 to-red-800 p-4 shadow-2xl">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-[22px] border-2 border-dashed border-white/60 text-white">
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    >
                      <Heart className="h-14 w-14 fill-white" />
                    </motion.div>
                    <p className="font-hand mt-3 text-2xl">Revealing...</p>
                  </div>
                </div>

                {/* Revealed Crisp White & Red Keepsake Collector Card */}
                <div className="backface-hidden rotate-y-180 gingham-red absolute inset-0 rounded-[32px] border-4 border-white p-3 shadow-2xl">
                  <div className="relative flex h-full w-full flex-col items-center justify-between rounded-[22px] border-2 border-red-200 bg-white p-6 text-center">
                    <div className="flex w-full items-center justify-between text-xs font-bold tracking-widest text-red-500 uppercase">
                      <span>Reason #{activeCard.number}</span>
                      <Heart className="h-4 w-4 fill-red-500 text-red-600" />
                    </div>

                    <div className="my-auto">
                      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
                        <Sparkles className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#2D1219] sm:text-3xl">
                        {activeCard.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#6B3A46]">
                        {activeCard.detail}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-red-400">
                      <Heart className="h-3 w-3 fill-red-400" />
                      <span>Tap card to flip</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Popup Controls */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const idx = currentIdx >= 0 ? currentIdx : 0;
                  onSelectCard(cards[(idx - 1 + cards.length) % cards.length]);
                }}
                aria-label="Previous reason card"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-md transition hover:scale-105"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={drawRandom}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:scale-105"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Draw Another Card ♥</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const idx = currentIdx >= 0 ? currentIdx : 0;
                  onSelectCard(cards[(idx + 1) % cards.length]);
                }}
                aria-label="Next reason card"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-md transition hover:scale-105"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 w-full max-w-[330px] rounded-3xl border border-red-200 bg-white/95 p-2 shadow-xl">
              <ReactionReplyBar
                targetType="reason"
                targetId={activeCard.id}
                targetTitle={activeCard.title}
                placeholder="React or reply to this card..."
                compact
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ReasonsSection() {
  const [deck, setDeck] = useState(REASONS_CARDS);
  const [unlockedIds, setUnlockedIds] = useState([]);
  const [spotlightCard, setSpotlightCard] = useState(null);

  const allUnlocked = unlockedIds.length === REASONS_CARDS.length;

  const handleUnlock = (reason) => {
    recordReasonFlipped(reason);
    setUnlockedIds((prev) => {
      if (prev.includes(reason.id)) return prev;
      const next = [...prev, reason.id];
      if (next.length === REASONS_CARDS.length) {
        setTimeout(() => {
          confetti({
            particleCount: 95,
            spread: 85,
            origin: { y: 0.55 },
            colors: ["#E11D48", "#FFFFFF", "#FDA4AF", "#FDE68A"],
          });
        }, 300);
      }
      return next;
    });
  };

  const handleShuffleDeck = () => {
    setDeck((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const handleResetGame = () => {
    setUnlockedIds([]);
    setDeck(REASONS_CARDS);
  };

  const openRandomCard = () => {
    const pick =
      REASONS_CARDS[Math.floor(Math.random() * REASONS_CARDS.length)];
    handleUnlock(pick);
    setSpotlightCard(pick);
  };

  const progressPct = Math.round(
    (unlockedIds.length / REASONS_CARDS.length) * 100
  );

  return (
    <section id="reasons" className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Heart className="h-3.5 w-3.5 fill-red-500" />
          <span>Mini-Game • Mystery Deck</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          Reasons Why You're My Favourite Person ♡
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          Play each mini-challenge to unlock all 6 mystery cards—complete the deck for a secret bonus reward!
        </p>

        {/* Game Scoreboard & Controls */}
        <div className="mx-auto mt-6 max-w-xl rounded-3xl border border-red-200 bg-white/90 p-4 shadow-md shadow-red-100/50">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#2D1219]">
              <Trophy className="h-4 w-4 text-red-500" />
              <span>
                Unlocked: {unlockedIds.length} / {REASONS_CARDS.length} Cards
              </span>
            </span>
            <span className="text-red-600">
              {allUnlocked
                ? "100% Bestie Master! 🎉"
                : `${progressPct}% Complete`}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-red-100">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4 }}
              className="h-full rounded-full bg-gradient-to-r from-red-400 via-red-500 to-rose-600"
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={openRandomCard}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:scale-105"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Draw Surprise Card ♥</span>
            </button>

            <button
              type="button"
              onClick={handleShuffleDeck}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shuffle Deck</span>
            </button>

            {unlockedIds.length > 0 && (
              <button
                type="button"
                onClick={handleResetGame}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-[#6B3A46] transition hover:bg-red-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Play Again</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Bonus Reward Banner when all 6/6 unlocked */}
      <AnimatePresence>
        {allUnlocked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="airmail-border mb-8 rounded-3xl p-[4px] shadow-xl shadow-red-200/60"
          >
            <div className="flex flex-col items-center justify-between gap-4 rounded-[20px] bg-white p-5 text-center sm:flex-row sm:text-left">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-md">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#2D1219]">
                    6/6 Unlocked! You Beat The Bestie Deck 🏆
                  </h3>
                  <p className="text-xs text-[#6B3A46] sm:text-sm">
                    You unlocked the secret Card #07 Bonus! Tap to claim your final reward.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSpotlightCard(BONUS_MASTER_CARD)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:scale-105"
              >
                <Gift className="h-4 w-4" />
                <span>Claim Bonus Card #07 🎁</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mystery Card Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {deck.map((reason, idx) => (
          <GameReasonCard
            key={reason.id}
            reason={reason}
            index={idx}
            isUnlocked={unlockedIds.includes(reason.id)}
            onUnlock={handleUnlock}
            onOpenSpotlight={(card) => setSpotlightCard(card)}
          />
        ))}
      </div>

      <CardRevealModal
        cards={allUnlocked ? [...REASONS_CARDS, BONUS_MASTER_CARD] : REASONS_CARDS}
        activeCard={spotlightCard}
        onClose={() => setSpotlightCard(null)}
        onSelectCard={(card) => {
          if (card.id !== BONUS_MASTER_CARD.id) handleUnlock(card);
          setSpotlightCard(card);
        }}
      />
    </section>
  );
}
