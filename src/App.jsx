import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowUp, Heart, Sparkles } from "lucide-react";
import { MUSIC_CONFIG, PHOTO_MEMORIES } from "./data/memoriesData";
import { FloatingDecorations } from "./components/FloatingDecorations";
import { OpeningScreen } from "./components/OpeningScreen";
import { Navbar } from "./components/Navbar";
import { BirthdayCounter } from "./components/BirthdayCounter";
import { PhotoGallery, PhotoLightbox } from "./components/PhotoGallery";
import { ReelsSection } from "./components/ReelsSection";
import { MovieSection } from "./components/MovieSection";
import { TimelineSection } from "./components/TimelineSection";
import { HeartfeltMessages } from "./components/HeartfeltMessages";
import { ReasonsSection } from "./components/ReasonsSection";
import { FinalLetterSection } from "./components/FinalLetterSection";
import { SendMeMessageCard } from "./components/SendMeMessageCard";
import { MusicPlayer } from "./components/MusicPlayer";
import { SecretSurpriseModal } from "./components/SecretSurpriseModal";
import { BouquetModal } from "./components/BouquetModal";
import { AdminDashboard } from "./components/AdminDashboard";
import { recordMilestone } from "./utils/activityStore";

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () =>
      window.location.hash === "#admin" ||
      new URLSearchParams(window.location.search).get("admin") === "1"
  );
  const [entered, setEntered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [bouquetOpen, setBouquetOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Music player state
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Happiness jar trigger ref so Navbar button can also trigger it
  const happinessTriggerRef = useRef(null);

  // Secret 5-tap heart surprise state
  const [secretClicks, setSecretClicks] = useState(0);
  const [secretUnlocked, setSecretUnlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    const syncRoute = () => {
      setIsAdminRoute(
        window.location.hash === "#admin" ||
          new URLSearchParams(window.location.search).get("admin") === "1"
      );
    };
    const onShortcut = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        window.location.hash = "admin";
        setIsAdminRoute(true);
      }
    };
    const onPauseBg = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("keydown", onShortcut);
    window.addEventListener("pause-bg-music", onPauseBg);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("keydown", onShortcut);
      window.removeEventListener("pause-bg-music", onPauseBg);
    };
  }, []);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handleEnterExperience = () => {
    setEntered(true);
    recordMilestone("openedSurpriseAt");
    startMusic();
  };

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !isMuted;
    audio.muted = next;
    setIsMuted(next);
  };

  const handleOpenTimelinePhoto = (event) => {
    const matchIdx = PHOTO_MEMORIES.findIndex((p) => p.src === event.photo);
    setLightboxIndex(matchIdx >= 0 ? matchIdx : 0);
  };

  const handleSecretHeartTap = () => {
    const next = secretClicks + 1;
    if (next >= 5) {
      setSecretClicks(0);
      setSecretUnlocked(true);
      recordMilestone("unlockedSecretAt");
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.75 },
        colors: ["#E11D48", "#DC2626", "#FFFFFF", "#FDA4AF"],
      });
    } else {
      setSecretClicks(next);
    }
  };

  const exitAdmin = () => {
    if (window.location.hash === "#admin") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return <AdminDashboard onExit={exitAdmin} />;
  }

  return (
    <div className="dreamy-bg relative min-h-screen w-full overflow-x-hidden">
      {/* Persistent audio element */}
      <audio ref={audioRef} src={MUSIC_CONFIG.src} loop preload="auto" />

      <FloatingDecorations cursorEnabled />

      <AnimatePresence mode="wait">
        {!entered ? (
          <OpeningScreen key="opening" onOpen={handleEnterExperience} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 pb-28"
          >
            <Navbar
              onOpenHappinessJar={() => {
                document
                  .getElementById("top")
                  ?.scrollIntoView({ behavior: "smooth" });
                setTimeout(() => happinessTriggerRef.current?.(), 300);
              }}
            />

            <BirthdayCounter
              happinessTriggerRef={happinessTriggerRef}
              onOpenBouquet={() => {
                setBouquetOpen(true);
                recordMilestone("bouquetOpenedAt");
              }}
            />

            <PhotoGallery onOpenPhoto={(idx) => setLightboxIndex(idx)} />

            <ReelsSection />

            <MovieSection />

            <TimelineSection onOpenTimelinePhoto={handleOpenTimelinePhoto} />

            <HeartfeltMessages />

            <ReasonsSection />

            <FinalLetterSection />

            <SendMeMessageCard />

            {/* Footer with Secret 5-Tap Heart */}
            <footer className="mx-auto max-w-4xl px-4 pt-4 pb-10 text-center">
              <div className="rounded-3xl border border-red-200/80 bg-white/85 px-6 py-6 shadow-sm backdrop-blur-sm">
                <p className="font-hand text-2xl text-[#2D1219]">
                  Made with every bit of love, memories & inside jokes ♡
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#7E4855]">
                  <span>Psst... tap this little heart 5 times for a secret:</span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 1.35 }}
                    onClick={handleSecretHeartTap}
                    aria-label="Secret heart easter egg"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-red-600 transition hover:bg-red-100"
                  >
                    <Heart className="h-4 w-4 fill-red-500 text-red-600" />
                    {secretClicks > 0 && (
                      <span className="font-semibold">{secretClicks}/5</span>
                    )}
                  </motion.button>
                  {secretUnlocked && (
                    <button
                      type="button"
                      onClick={() => setSecretUnlocked(true)}
                      className="inline-flex cursor-pointer items-center gap-1 font-medium text-red-600 underline underline-offset-2"
                    >
                      <Sparkles className="h-3 w-3" />
                      View secret coupon again
                    </button>
                  )}
                </div>

                {/* Discreet owner-only double-click dot */}
                <button
                  type="button"
                  onDoubleClick={() => {
                    window.location.hash = "admin";
                    setIsAdminRoute(true);
                  }}
                  title=" "
                  aria-label="Private corner"
                  className="mx-auto mt-3 block h-2 w-2 rounded-full bg-red-200/50 opacity-40 transition hover:opacity-80"
                />
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Lightbox & Secret Modal */}
      <PhotoLightbox
        photos={PHOTO_MEMORIES}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />

      <SecretSurpriseModal
        isOpen={secretUnlocked}
        onClose={() => setSecretUnlocked(false)}
      />

      <BouquetModal
        isOpen={bouquetOpen}
        onClose={() => setBouquetOpen(false)}
      />

      {/* Floating Music Player (shown after entering) */}
      {entered && (
        <MusicPlayer
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
        />
      )}

      {/* Back to Top Button */}
      <AnimatePresence>
        {entered && showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed right-4 bottom-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white/95 text-red-600 shadow-lg shadow-red-200/50 backdrop-blur-md transition hover:-translate-y-1 hover:bg-red-50 sm:right-6 sm:bottom-6"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
