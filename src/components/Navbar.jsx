import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#memories", label: "Memories" },
  { href: "#reels", label: "Reels" },
  { href: "#messages", label: "Letters" },
  { href: "#movie", label: "Movie" },
  { href: "#reasons", label: "Reasons" },
  { href: "#playlist-puzzle", label: "Playlist" },
  { href: "#final-letter", label: "Final Note" },
];

export function Navbar({ onOpenHappinessJar }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-3 z-30 mx-auto max-w-5xl px-4">
      <nav className="relative flex items-center justify-between gap-2 rounded-full border border-red-200/80 bg-white/90 px-4 py-2.5 shadow-md shadow-red-100/60 backdrop-blur-md">
        <a
          href="#top"
          className="flex items-center gap-1.5 text-sm font-semibold text-[#2D1219] whitespace-nowrap"
        >
          <Heart className="h-4 w-4 fill-red-500 text-red-600" />
          <span className="font-hand text-xl leading-none">Our Little World</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-[#6B3A46] whitespace-nowrap transition hover:bg-red-50 hover:text-red-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenHappinessJar}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-500 hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Little Happiness</span>
            <span className="sm:hidden">Happiness</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-red-200 bg-white text-red-600 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="mt-2 grid grid-cols-2 gap-1.5 rounded-3xl border border-red-200 bg-white/95 p-3 shadow-xl shadow-red-100/70 backdrop-blur-md md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-3 py-2 text-center text-sm font-medium text-[#5A2935] transition hover:bg-red-50 hover:text-red-600"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
