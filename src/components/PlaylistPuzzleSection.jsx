import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Check,
  Disc3,
  ExternalLink,
  Eye,
  Heart,
  Lock,
  Music,
  Puzzle,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { PLAYLIST_PUZZLE } from "../data/memoriesData";
import { recordMilestone } from "../utils/activityStore";

const SOLVED_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8];

function createShuffledBoard() {
  const arr = [...SOLVED_ORDER];
  // Fisher-Yates shuffle ensuring at most 3 tiles start in their solved positions
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.filter((val, idx) => val === idx).length > 3);
  return arr;
}

export function PlaylistPuzzleSection({ hasOpenedPlaylist, onOpenPlaylist }) {
  const [tiles, setTiles] = useState(createShuffledBoard);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [peeking, setPeeking] = useState(false);

  const matchedCount = tiles.filter((val, idx) => val === idx).length;

  useEffect(() => {
    if (!isSolved && matchedCount === 9) {
      setIsSolved(true);
      setSelectedSlot(null);
      recordMilestone("playlistUnlockedAt");
      confetti({
        particleCount: 85,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#E11D48", "#FFFFFF", "#1DB954", "#FDA4AF"],
      });
    }
  }, [matchedCount, isSolved]);

  const handleTileTap = (slotIdx) => {
    if (isSolved || peeking) return;

    if (selectedSlot === null) {
      setSelectedSlot(slotIdx);
      return;
    }

    if (selectedSlot === slotIdx) {
      setSelectedSlot(null);
      return;
    }

    setTiles((prev) => {
      const next = [...prev];
      [next[selectedSlot], next[slotIdx]] = [next[slotIdx], next[selectedSlot]];
      return next;
    });
    setMoves((m) => m + 1);
    setSelectedSlot(null);
  };

  const handleShuffle = () => {
    setTiles(createShuffledBoard());
    setSelectedSlot(null);
    setMoves(0);
    setIsSolved(false);
  };

  const handlePeek = () => {
    setPeeking(true);
    setTimeout(() => setPeeking(false), 2000);
  };

  return (
    <section
      id="playlist-puzzle"
      className="mx-auto max-w-4xl px-4 py-14 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Puzzle className="h-3.5 w-3.5" />
          <span>{PLAYLIST_PUZZLE.eyebrow}</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          {PLAYLIST_PUZZLE.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          {PLAYLIST_PUZZLE.subtitle}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="airmail-border rounded-[34px] p-[5px] shadow-2xl shadow-red-200/60"
      >
        <div className="grid grid-cols-1 items-center gap-8 rounded-[29px] bg-white/95 p-6 sm:p-9 md:grid-cols-2">
          {/* Left: 3x3 Interactive Photo Puzzle */}
          <div className="flex flex-col items-center">
            {/* HUD Row */}
            <div className="mb-3 flex w-full max-w-[330px] items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-red-600">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Matched: {matchedCount} / 9</span>
              </span>
              <span className="text-[#6B3A46]">Moves: {moves}</span>
            </div>

            {/* 3x3 Tile Grid */}
            <div className="relative aspect-square w-full max-w-[330px] overflow-hidden rounded-2xl border-4 border-red-100 bg-red-50 p-1 shadow-inner">
              {peeking ? (
                <img
                  src={PLAYLIST_PUZZLE.image}
                  alt="Full photo hint"
                  className="h-full w-full rounded-xl object-cover"
                />
              ) : isSolved ? (
                <motion.div
                  initial={{ scale: 0.96, opacity: 0.8 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative h-full w-full overflow-hidden rounded-xl"
                >
                  <img
                    src={PLAYLIST_PUZZLE.image}
                    alt="Solved puzzle memory"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-red-600 shadow-md whitespace-nowrap">
                    Puzzle Solved! ♥
                  </div>
                </motion.div>
              ) : (
                <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-1">
                  {tiles.map((pieceIndex, slotIdx) => {
                    const col = pieceIndex % 3;
                    const row = Math.floor(pieceIndex / 3);
                    const isSelected = selectedSlot === slotIdx;
                    const isCorrect = pieceIndex === slotIdx;

                    return (
                      <motion.button
                        key={`${slotIdx}-${pieceIndex}`}
                        type="button"
                        layout
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleTileTap(slotIdx)}
                        aria-label={`Puzzle tile ${slotIdx + 1}`}
                        style={{
                          backgroundImage: `url(${PLAYLIST_PUZZLE.image})`,
                          backgroundSize: "300% 300%",
                          backgroundPosition: `${col * 50}% ${row * 50}%`,
                        }}
                        className={`relative h-full w-full cursor-pointer overflow-hidden rounded-lg transition-all ${
                          isSelected
                            ? "z-10 scale-[0.95] ring-4 ring-red-500 shadow-lg"
                            : isCorrect
                              ? "ring-2 ring-emerald-400/80"
                              : "hover:brightness-105"
                        }`}
                      >
                        {isCorrect && (
                          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Puzzle Controls */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
              {!isSolved && (
                <button
                  type="button"
                  onClick={handlePeek}
                  disabled={peeking}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5A2935] transition hover:bg-red-50 disabled:opacity-60"
                >
                  <Eye className="h-3.5 w-3.5 text-red-500" />
                  <span>{peeking ? "Peeking..." : "Peek Photo"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>{isSolved ? "Play Again" : "Reshuffle"}</span>
              </button>
            </div>
          </div>

          {/* Right: Locked / Unlocked Spotify Playlist Card */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <AnimatePresence mode="wait">
              {!isSolved ? (
                <motion.div
                  key="locked"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="w-full rounded-3xl border-2 border-dashed border-red-200 bg-red-50/45 p-6"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-red-500 shadow-sm md:mx-0">
                    <Lock className="h-6 w-6" />
                  </div>

                  <span className="mt-4 inline-block rounded-full bg-white px-3 py-0.5 text-[11px] font-bold tracking-wide text-red-500 uppercase">
                    Spotify Playlist Locked 🔒
                  </span>

                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#2D1219] sm:text-3xl">
                    Tap two pieces to swap!
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#6B3A46]">
                    Solve all 9 tiles of our picture on the left to unlock the secret Spotify playlist link waiting inside.
                  </p>

                  {/* Mini progress bar */}
                  <div className="mt-5">
                    <div className="mb-1.5 flex justify-between text-xs font-semibold text-[#6B3A46]">
                      <span>Puzzle Progress</span>
                      <span className="text-red-600">
                        {Math.round((matchedCount / 9) * 100)}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                      <motion.div
                        animate={{ width: `${(matchedCount / 9) * 100}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-red-400 to-rose-600"
                      />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="unlocked"
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  className="w-full rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-red-50/60 p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center gap-3 md:justify-start">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1DB954] text-white shadow-md"
                    >
                      <Disc3 className="h-6 w-6" />
                    </motion.div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                      <Music className="h-3.5 w-3.5" />
                      Playlist Unlocked!
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-3xl font-semibold text-[#2D1219]">
                    {PLAYLIST_PUZZLE.playlistTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#5A2935]">
                    {PLAYLIST_PUZZLE.unlockNote}
                  </p>

                  <a
                    href={PLAYLIST_PUZZLE.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onOpenPlaylist?.()}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1DB954] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition hover:scale-[1.02] hover:bg-[#1aa34a]"
                  >
                    <Heart className="h-4 w-4 fill-white" />
                    <span>Open Spotify Playlist</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  {hasOpenedPlaylist && (
                    <p className="mt-3 text-center text-xs font-semibold text-emerald-700 md:text-left">
                      ✓ Final Birthday Letter below is now unlocked! ♥
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
