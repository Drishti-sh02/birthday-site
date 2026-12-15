import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Heart, MapPin, X } from "lucide-react";
import { PHOTO_MEMORIES } from "../data/memoriesData";
import { loadActivity, togglePhotoLike } from "../utils/activityStore";
import { ReactionReplyBar } from "./ReactionReplyBar";

export function PhotoLightbox({ photos, currentIndex, onClose, onNavigate }) {
  const [likedIds, setLikedIds] = useState(() =>
    loadActivity().likedPhotos.map((p) => p.id)
  );

  useEffect(() => {
    const sync = () =>
      setLikedIds(loadActivity().likedPhotos.map((p) => p.id));
    window.addEventListener("activity-updated", sync);
    return () => window.removeEventListener("activity-updated", sync);
  }, []);
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % photos.length);
      if (e.key === "ArrowLeft")
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, photos.length, onClose, onNavigate]);

  const photo = currentIndex !== null ? photos[currentIndex] : null;

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1219]/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Photo memory lightbox"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo popup"
            className="absolute top-4 right-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-lg transition hover:scale-105 hover:bg-red-50 sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photograph"
            className="absolute left-3 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-lg transition hover:scale-105 hover:bg-red-50 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex + 1) % photos.length);
            }}
            aria-label="Next photograph"
            className="absolute right-3 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow-lg transition hover:scale-105 hover:bg-red-50 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Red & White Polaroid Studio Popup */}
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.86, y: 18, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl border-2 border-red-200 bg-white p-4 pb-6 shadow-2xl sm:p-6 sm:pb-8"
          >
            {/* Red-and-white gingham tape strip at top */}
            <div className="gingham-red pointer-events-none absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-1 rounded-xs border border-red-200/70 shadow-sm" />

            <div className="overflow-hidden rounded-xl border border-red-100 bg-red-50/40">
              <img
                src={photo.src}
                alt={photo.caption}
                className="mx-auto max-h-[58vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 text-center">
              <p className="font-hand text-2xl text-[#2D1219] sm:text-3xl">
                {photo.caption}
              </p>
              {photo.note && (
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6B3A46]">
                  {photo.note}
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-[#8C4E5B]">
                {photo.date && <span>{photo.date}</span>}
                {photo.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-red-500" />
                    {photo.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 font-semibold text-red-600">
                  <Heart className="h-3 w-3 fill-red-500" />
                  {currentIndex + 1} / {photos.length}
                </span>
              </div>

              <div className="mt-4 text-left">
                <ReactionReplyBar
                  targetType="photo"
                  targetId={photo.id}
                  targetTitle={photo.caption}
                  placeholder="Write a memory note on this photo..."
                  isLiked={likedIds.includes(photo.id)}
                  onToggleLike={() => togglePhotoLike(photo)}
                  compact
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PhotoGallery({ onOpenPhoto }) {
  const [burstHearts, setBurstHearts] = useState([]);
  const [activity, setActivity] = useState(loadActivity);

  useEffect(() => {
    const sync = () => setActivity(loadActivity());
    window.addEventListener("activity-updated", sync);
    return () => window.removeEventListener("activity-updated", sync);
  }, []);

  const handleCardClick = (e, index) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX || rect.left + rect.width / 2;
    const cy = e.clientY || rect.top + rect.height / 2;
    const burstId = Date.now() + Math.random();

    const particles = Array.from({ length: 7 }).map((_, i) => ({
      id: `${burstId}-${i}`,
      x: cx,
      y: cy,
      dx: (Math.random() - 0.5) * 95,
      dy: -40 - Math.random() * 65,
      scale: 0.7 + Math.random() * 0.65,
      white: i % 3 === 0,
    }));

    setBurstHearts((prev) => [...prev, ...particles]);
    setTimeout(() => {
      setBurstHearts((prev) =>
        prev.filter((p) => !p.id.startsWith(String(burstId)))
      );
    }, 900);

    onOpenPhoto(index);
  };

  return (
    <section id="memories" className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      {/* Floating red & white heart burst overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        <AnimatePresence>
          {burstHearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ opacity: 1, x: heart.x, y: heart.y, scale: 0.4 }}
              animate={{
                opacity: 0,
                x: heart.x + heart.dx,
                y: heart.y + heart.dy,
                scale: heart.scale,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="fixed top-0 left-0"
            >
              <Heart
                className={`h-5 w-5 ${
                  heart.white
                    ? "fill-white text-red-400"
                    : "fill-red-500 text-red-600"
                }`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-1 text-xs font-semibold text-red-600 shadow-xs">
          <Camera className="h-3.5 w-3.5" />
          <span>Photo Scrapbook</span>
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold text-[#2D1219] sm:text-5xl">
          Our Little Memories 📸
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#6B3A46] sm:text-base">
          Tap any Polaroid to zoom in and relive the story behind it.
        </p>
      </motion.div>

      {/* Scattered Crisp White Polaroid Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {PHOTO_MEMORIES.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 24, rotate: photo.rotation }}
            whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
            whileHover={{
              y: -8,
              rotate: 0,
              scale: 1.03,
              transition: { duration: 0.25 },
            }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: index * 0.07 }}
            onClick={(e) => handleCardClick(e, index)}
            className="group relative mx-auto w-full max-w-[330px] cursor-pointer rounded-sm border border-red-100 bg-white p-3.5 pb-6 polaroid-shadow transition-shadow duration-300 hover:polaroid-shadow-hover"
          >
            {/* Washi tape accent */}
            <div
              className={`pointer-events-none absolute -top-3 left-1/2 h-6 w-22 -translate-x-1/2 -rotate-2 rounded-xs border border-red-200/60 ${photo.tapeColor} shadow-xs backdrop-blur-xs`}
            />

            <div className="relative aspect-[4/4.3] overflow-hidden rounded-xs bg-red-50">
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-red-950/15 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            </div>

            <div className="mt-4 px-1 text-center">
              <p className="font-hand text-2xl leading-snug text-[#2D1219]">
                {photo.caption}
              </p>
              <div className="mt-1.5 flex items-center justify-center gap-2 text-[11px] font-medium text-[#7E4855]">
                <span>{photo.date}</span>
                <span>•</span>
                <span className="font-semibold text-red-500">
                  {(() => {
                    const replyCount = activity.replies.filter(
                      (r) => r.targetType === "photo" && r.targetId === photo.id
                    ).length;
                    const liked = activity.likedPhotos.some(
                      (p) => p.id === photo.id
                    );
                    if (replyCount > 0) {
                      return `${liked ? "♥ " : ""}${replyCount} ${
                        replyCount === 1 ? "reply" : "replies"
                      } saved`;
                    }
                    return liked ? "Liked ♥" : "Tap to open ♥";
                  })()}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
