import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const AMBIENT_ITEMS = [
  { id: 1, type: "red-heart", left: "6%", top: "14%", size: 17, delay: 0, dur: 7 },
  { id: 2, type: "white-heart", left: "14%", top: "62%", size: 16, delay: 1.2, dur: 6 },
  { id: 3, type: "sparkle", left: "88%", top: "18%", size: 16, delay: 0.6, dur: 8 },
  { id: 4, type: "red-heart", left: "92%", top: "54%", size: 15, delay: 2.1, dur: 6.5 },
  { id: 5, type: "white-heart", left: "78%", top: "82%", size: 17, delay: 1.5, dur: 7.5 },
  { id: 6, type: "sparkle", left: "22%", top: "30%", size: 13, delay: 2.7, dur: 5.8 },
  { id: 7, type: "red-heart", left: "10%", top: "85%", size: 18, delay: 1.8, dur: 8.5 },
  { id: 8, type: "white-heart", left: "84%", top: "36%", size: 14, delay: 0.4, dur: 6.2 },
];

export function FloatingDecorations({ cursorEnabled = true }) {
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    if (!cursorEnabled) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    let lastTime = 0;
    const handleMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 90) return;
      lastTime = now;
      const id = now + Math.random();
      const isWhite = Math.random() > 0.65;
      setTrail((prev) => [
        ...prev.slice(-8),
        { id, x: e.clientX, y: e.clientY, isWhite },
      ]);
      setTimeout(() => {
        setTrail((prev) => prev.filter((item) => item.id !== id));
      }, 750);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [cursorEnabled]);

  return (
    <>
      {/* Ambient floating red & white hearts */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {AMBIENT_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            style={{ left: item.left, top: item.top }}
            animate={{
              y: [0, -16, 0],
              x: [0, 7, -5, 0],
              rotate: [0, 8, -6, 0],
              opacity: [0.35, 0.72, 0.35],
            }}
            transition={{
              duration: item.dur,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            }}
            className="absolute"
          >
            {item.type === "red-heart" && (
              <Heart
                size={item.size}
                className="fill-red-500/75 text-red-600/80 drop-shadow-xs"
              />
            )}
            {item.type === "white-heart" && (
              <Heart
                size={item.size}
                className="fill-white text-red-300 drop-shadow-sm"
              />
            )}
            {item.type === "sparkle" && (
              <Sparkles size={item.size} className="text-red-400/75" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Desktop trailing tiny red & white hearts */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        <AnimatePresence>
          {trail.map((pt) => (
            <motion.div
              key={pt.id}
              initial={{ opacity: 0.85, scale: 0.5, x: pt.x - 6, y: pt.y - 6 }}
              animate={{ opacity: 0, scale: 1.2, y: pt.y - 30 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="fixed top-0 left-0"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  pt.isWhite
                    ? "fill-white text-red-400"
                    : "fill-red-500 text-red-600"
                }`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
