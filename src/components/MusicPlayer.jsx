import { motion } from "framer-motion";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { MUSIC_CONFIG } from "../data/memoriesData";

export function MusicPlayer({ isPlaying, isMuted, onTogglePlay, onToggleMute }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="fixed bottom-4 left-3 z-40 sm:bottom-6 sm:left-6"
    >
      <div className="flex items-center gap-2 rounded-full border border-red-200 bg-white/95 px-2 py-1.5 shadow-lg shadow-red-200/50 backdrop-blur-md sm:gap-2.5 sm:px-3 sm:py-2">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-sm transition hover:scale-105 active:scale-95 sm:h-9 sm:w-9"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
        </button>

        <div className="hidden pr-1 sm:block">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2D1219]">
            <Music className="h-3 w-3 text-red-500" />
            <span>{MUSIC_CONFIG.title}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#7E4855]">
            <span>{isPlaying ? (isMuted ? "Muted" : "Playing softly") : "Paused"}</span>
            {isPlaying && !isMuted && (
              <span className="inline-flex h-2.5 items-end gap-[2px]">
                {[0, 0.2, 0.4].map((d, idx) => (
                  <motion.span
                    key={idx}
                    animate={{ height: ["3px", "10px", "4px"] }}
                    transition={{ duration: 0.7, repeat: Infinity, delay: d }}
                    className="w-[2px] rounded-full bg-red-500"
                  />
                ))}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute music" : "Mute music"}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-red-100 bg-red-50 text-red-600 transition hover:bg-red-100"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </motion.div>
  );
}
