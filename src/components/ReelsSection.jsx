import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Heart,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { REEL_VIDEOS } from "../data/memoriesData";
import { loadActivity, toggleReelLike } from "../utils/activityStore";
import { ReactionReplyBar } from "./ReactionReplyBar";

function ReelCard({ reel, isActive, onSelect, isLiked, onToggleLike }) {
  const videoRef = useRef(null);
  const cardRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    const card = cardRef.current;
    if (!video || !card) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.65 && isActive) {
            video
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: [0.3, 0.65, 0.9] }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [isActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!isActive) {
      video.pause();
      setIsPlaying(false);
    } else {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [isActive]);

  const togglePlay = (e) => {
    e.stopPropagation();
    onSelect();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={togglePlay}
      animate={{
        scale: isActive ? 1 : 0.94,
        opacity: isActive ? 1 : 0.78,
      }}
      transition={{ duration: 0.35 }}
      className="relative aspect-[9/16] w-[265px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-[28px] border-4 border-white bg-[#2D1219] shadow-xl shadow-red-200/60 ring-1 ring-red-200/70 sm:w-[295px]"
    >
      <video
        ref={videoRef}
        src={reel.src}
        poster={reel.poster}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        className="h-full w-full object-cover"
      />

      {/* Top gradient & date/tag pills */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 via-black/15 to-transparent p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-red-500/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            {reel.tag}
          </span>
          <span className="text-[11px] font-medium text-white/95">
            {reel.date}
          </span>
        </div>
      </div>

      {/* Center Play/Pause indicator when paused */}
      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-red-600 shadow-lg backdrop-blur-sm">
            <Play className="h-6 w-6 translate-x-[1px]" />
          </div>
        </div>
      )}

      {/* Bottom gradient, caption, controls & progress bar */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 pt-12">
        <p className="font-hand text-2xl leading-snug text-white drop-shadow-sm">
          {reel.caption}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md transition hover:bg-red-500/80"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px]" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md transition hover:bg-red-500/80"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike();
            }}
            aria-label="Like memory reel"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md transition hover:scale-110"
          >
            <Heart
              className={`h-4 w-4 transition ${
                isLiked ? "fill-red-500 text-red-500" : "text-white"
              }`}
            />
          </button>
        </div>

        {/* Ruby red progress bar */}
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full rounded-full bg-red-500 transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function ReelsSection() {
  const scrollContainerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [likedReelIds, setLikedReelIds] = useState(() =>
    loadActivity().likedReels.map((r) => r.id)
  );

  useEffect(() => {
    const sync = () =>
      setLikedReelIds(loadActivity().likedReels.map((r) => r.id));
    window.addEventListener("activity-updated", sync);
    return () => window.removeEventListener("activity-updated", sync);
  }, []);

  const activeReel = REEL_VIDEOS[activeIndex] || REEL_VIDEOS[0];

  const scrollToReel = (index) => {
    const clamped = Math.max(0, Math.min(REEL_VIDEOS.length - 1, index));
    setActiveIndex(clamped);
    const container = scrollContainerRef.current;
    if (!container) return;
    const child = container.children[clamped];
    if (child) {
      child.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section id="reels" className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Film className="h-3.5 w-3.5" />
          <span>Video Reels</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          Our Memories, But Make Them a Movie ♡
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          Swipe or tap through our little vertical film moments—hit play or unmute any reel anytime.
        </p>
      </motion.div>

      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 py-4 sm:gap-7 sm:px-10 lg:justify-center"
        >
          {REEL_VIDEOS.map((reel, idx) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              isActive={activeIndex === idx}
              onSelect={() => scrollToReel(idx)}
              isLiked={likedReelIds.includes(reel.id)}
              onToggleLike={() => toggleReelLike(reel)}
            />
          ))}
        </div>

        {/* Navigation Dots & Arrows */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToReel(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous video reel"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 shadow-sm transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {REEL_VIDEOS.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => scrollToReel(idx)}
                aria-label={`Select reel ${idx + 1}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  activeIndex === idx
                    ? "w-7 bg-red-500"
                    : "w-2.5 bg-red-200 hover:bg-red-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToReel(activeIndex + 1)}
            disabled={activeIndex === REEL_VIDEOS.length - 1}
            aria-label="Next video reel"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 shadow-sm transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Reaction & reply bar for the active reel */}
        {activeReel && (
          <div className="mx-auto mt-6 max-w-md rounded-3xl border border-red-200/80 bg-white/90 p-3 shadow-sm">
            <ReactionReplyBar
              targetType="reel"
              targetId={activeReel.id}
              targetTitle={activeReel.caption}
              placeholder={`Reply to "${activeReel.date}" reel...`}
              isLiked={likedReelIds.includes(activeReel.id)}
              onToggleLike={() => toggleReelLike(activeReel)}
              compact
            />
          </div>
        )}
      </div>
    </section>
  );
}
