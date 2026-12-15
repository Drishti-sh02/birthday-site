import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Clapperboard,
  Heart,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { FEATURE_MOVIE } from "../data/memoriesData";
import { loadActivity, toggleReelLike } from "../utils/activityStore";
import { ReactionReplyBar } from "./ReactionReplyBar";

function formatClock(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MovieSection() {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLiked, setIsLiked] = useState(() =>
    loadActivity().likedReels.some((r) => r.id === FEATURE_MOVIE.id)
  );

  useEffect(() => {
    const sync = () =>
      setIsLiked(
        loadActivity().likedReels.some((r) => r.id === FEATURE_MOVIE.id)
      );
    window.addEventListener("activity-updated", sync);
    return () => window.removeEventListener("activity-updated", sync);
  }, []);

  // Pause automatically if scrolled far out of view while playing
  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      if (!video.muted) {
        window.dispatchEvent(new Event("pause-bg-music"));
      }
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const next = !isMuted;
    video.muted = next;
    setIsMuted(next);
    if (!next && !video.paused) {
      window.dispatchEvent(new Event("pause-bg-music"));
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    video.currentTime = ratio * duration;
    setCurrentTime(video.currentTime);
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    const wrapper = containerRef.current;
    if (video?.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (wrapper?.requestFullscreen) {
      wrapper.requestFullscreen().catch(() => {});
    }
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <section id="movie" className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Clapperboard className="h-3.5 w-3.5" />
          <span>{FEATURE_MOVIE.eyebrow}</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          {FEATURE_MOVIE.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#6B3A46] sm:text-base">
          {FEATURE_MOVIE.subtitle}
        </p>
      </motion.div>

      {/* Big Cinema Screen Frame */}
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.65 }}
        className="airmail-border rounded-[34px] p-[5px] shadow-2xl shadow-red-200/60"
      >
        <div className="rounded-[29px] bg-white p-4 sm:p-6">
          {/* Theater Header Bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold tracking-wider text-red-600 uppercase border border-red-100">
                <Sparkles className="h-3 w-3" />
                {FEATURE_MOVIE.durationLabel}
              </span>
              <span className="font-hand text-xl font-semibold text-[#2D1219] sm:text-2xl">
                {FEATURE_MOVIE.title}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                toggleReelLike({
                  id: FEATURE_MOVIE.id,
                  caption: FEATURE_MOVIE.title,
                  poster: FEATURE_MOVIE.poster,
                })
              }
              aria-label="Love feature movie"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold transition ${
                isLiked
                  ? "border-red-500 bg-red-500 text-white shadow-xs"
                  : "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-white" : ""}`} />
              <span>{isLiked ? "Loved ♥" : "Love Movie"}</span>
            </button>
          </div>

          {/* 16:9 Widescreen Video Viewport */}
          <div
            onClick={togglePlay}
            className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border border-red-100 bg-[#1B0B10] shadow-inner"
          >
            <video
              ref={videoRef}
              src={FEATURE_MOVIE.src}
              poster={FEATURE_MOVIE.poster}
              muted={isMuted}
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
              onEnded={() => setIsPlaying(false)}
              className="h-full w-full object-contain"
            />

            {/* Dramatic Premiere Play Overlay when paused */}
            {!isPlaying && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#2D1219]/75 via-[#2D1219]/35 to-transparent p-4 text-center">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-xl shadow-red-950/40 sm:h-20 sm:w-20"
                >
                  <Play className="h-7 w-7 translate-x-[2px] fill-white sm:h-8 sm:w-8" />
                </motion.div>
                <span className="font-hand mt-3 text-2xl text-white drop-shadow-md sm:text-3xl">
                  Tap to Play Our Movie ♥
                </span>
              </div>
            )}

            {/* Cinematic Bottom Control Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-8 pb-3.5 text-white"
            >
              {/* Seekable timeline bar */}
              <div
                onClick={handleSeek}
                role="slider"
                aria-label="Movie timeline"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                tabIndex={0}
                className="group/bar mb-3 h-2 w-full cursor-pointer overflow-hidden rounded-full bg-white/30 transition-all hover:h-2.5"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-red-400 to-red-500 transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause movie" : "Play movie"}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition hover:bg-red-500"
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
                    aria-label={isMuted ? "Unmute movie" : "Mute movie"}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition hover:bg-red-500"
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>

                  <span className="text-xs font-medium text-white/90 tabular-nums">
                    {formatClock(currentTime)} / {formatClock(duration)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen movie"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition hover:bg-red-500"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Caption + Reaction/Reply Bar */}
          <p className="font-hand mt-4 text-center text-2xl text-[#2D1219]">
            “{FEATURE_MOVIE.caption}”
          </p>

          <div className="mx-auto mt-4 max-w-xl">
            <ReactionReplyBar
              targetType="movie"
              targetId={FEATURE_MOVIE.id}
              targetTitle={FEATURE_MOVIE.title}
              placeholder="Write your review or reaction to our movie..."
              isLiked={isLiked}
              onToggleLike={() =>
                toggleReelLike({
                  id: FEATURE_MOVIE.id,
                  caption: FEATURE_MOVIE.title,
                  poster: FEATURE_MOVIE.poster,
                })
              }
              compact
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
