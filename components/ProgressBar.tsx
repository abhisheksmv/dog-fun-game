"use client";

import { motion } from "framer-motion";
import { GAME_CONFIG } from "@/lib/gameState";

interface ProgressBarProps {
  total: number;
}

export default function ProgressBar({ total }: ProgressBarProps) {
  const pct = Math.min((total / GAME_CONFIG.REWARD_THRESHOLD) * 100, 100);
  const isAlmostThere = pct >= 75;
  const isDone = pct >= 100;

  // Dog walks from left (🐾) toward gift on right — position matches pct
  const dogPosition = Math.min(pct, 96); // cap so dog doesn't overlap the gift icon

  return (
    <div className="px-5 py-2">
      <div className="flex items-center gap-2">
        {/* Track */}
        <span className="text-base">🐾</span>
        <div className="relative flex-1 h-3.5 bg-[#F0DCC8] rounded-full overflow-visible">
          {/* Fill */}
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, #F5A84E, #E86868)" }}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
          {/* Walking dog emoji marker */}
          {pct > 0 && (
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 text-sm pointer-events-none"
              initial={{ left: "0%" }}
              animate={{ left: `${dogPosition}%` }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{ transform: "translate(-50%, -55%)" }}
            >
              🐕
            </motion.div>
          )}
        </div>
        {/* Gift — glows when nearly there */}
        <motion.span
          className="text-lg"
          animate={
            isDone
              ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] }
              : isAlmostThere
              ? { scale: [1, 1.08, 1] }
              : {}
          }
          transition={{ duration: 0.6, repeat: isDone || isAlmostThere ? Infinity : 0, repeatDelay: 1.5 }}
        >
          🎁
        </motion.span>
      </div>

      {/* Countdown text */}
      <motion.p
        key={isDone ? "done" : isAlmostThere ? "close" : total}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-xs font-bold mt-1"
        style={{ color: isDone ? "#E86868" : isAlmostThere ? "#E8906A" : "#C8A080" }}
      >
        {isDone
          ? "surprise unlocked!! 🎁✨"
          : isAlmostThere
          ? `just ${GAME_CONFIG.REWARD_THRESHOLD - total} more treat${GAME_CONFIG.REWARD_THRESHOLD - total === 1 ? "" : "s"}!! 🌟`
          : `${GAME_CONFIG.REWARD_THRESHOLD - total} more treats until your surprise 🎁`}
      </motion.p>
    </div>
  );
}
