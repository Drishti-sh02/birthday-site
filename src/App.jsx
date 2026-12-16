import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { PHOTO_MEMORIES } from "./data/memoriesData";
import { FloatingDecorations } from "./components/FloatingDecorations";
import { OpeningScreen } from "./components/OpeningScreen";
import { Navbar } from "./components/Navbar";
import { BirthdayCounter } from "./components/BirthdayCounter";
import { PhotoGallery, PhotoLightbox } from "./components/PhotoGallery";
import { ReelsSection } from "./components/ReelsSection";
import { MovieSection } from "./components/MovieSection";
import { HeartfeltMessages } from "./components/HeartfeltMessages";
import { ReasonsSection } from "./components/ReasonsSection";
import { PlaylistPuzzleSection } from "./components/PlaylistPuzzleSection";
import { FinalLetterSection } from "./components/FinalLetterSection";
import { SendMeMessageCard } from "./components/SendMeMessageCard";
import { BouquetModal } from "./components/BouquetModal";
import { AdminDashboard } from "./components/AdminDashboard";
import { hydrateActivityFromDb, recordMilestone } from "./utils/activityStore";

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () =>
      window.location.hash === "#admin" ||
      new URLSearchParams(window.location.search).get("admin") === "1"
  );
  const [entered, setEntered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [bouquetOpen, setBouquetOpen] = useState(false);
  const [hasOpenedPlaylist, setHasOpenedPlaylist] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Happiness jar trigger ref so Navbar button can also trigger it
  const happinessTriggerRef = useRef(null);

  useEffect(() => {
    hydrateActivityFromDb();
  }, []);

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
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("keydown", onShortcut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("keydown", onShortcut);
    };
  }, []);

  const handleEnterExperience = () => {
    setEntered(true);
    recordMilestone("openedSurpriseAt");
  };

  const handleOpenBouquet = () => {
    setBouquetOpen(true);
    recordMilestone("bouquetOpenedAt");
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
              onOpenBouquet={handleOpenBouquet}
            />

            <PhotoGallery onOpenPhoto={(idx) => setLightboxIndex(idx)} />

            <ReelsSection />

            <HeartfeltMessages />

            <MovieSection />

            <ReasonsSection />

            <PlaylistPuzzleSection
              hasOpenedPlaylist={hasOpenedPlaylist}
              onOpenPlaylist={() => setHasOpenedPlaylist(true)}
            />

            <FinalLetterSection isLocked={!hasOpenedPlaylist} />

            <SendMeMessageCard />

            {/* Cursive Calligraphy Happy Birthday Closing Note directly on background */}
            <footer className="mx-auto max-w-4xl px-4 pt-6 pb-14 text-center">
              <p className="font-script text-4xl font-semibold text-red-600/90 sm:text-5xl">
                Happy Birthday Once Again, My Chulbul ♡
              </p>
              <p className="font-script mt-2 text-2xl text-[#6B3A46] sm:text-3xl">
                Here&apos;s to growing up side by side, endless laughs, and a lifetime of us ♥
              </p>

              {/* Discreet owner-only double-click dot */}
              <button
                type="button"
                onDoubleClick={() => {
                  window.location.hash = "admin";
                  setIsAdminRoute(true);
                }}
                title=" "
                aria-label="Private corner"
                className="mx-auto mt-4 block h-2 w-2 rounded-full bg-red-200/50 opacity-40 transition hover:opacity-80"
              />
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

      <BouquetModal
        isOpen={bouquetOpen}
        onClose={() => setBouquetOpen(false)}
      />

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
