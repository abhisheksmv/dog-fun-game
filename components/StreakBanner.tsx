"use client";

import { motion } from "framer-motion";

interface StreakBannerProps {
  streak: number;
  totalDays: number;
  isFedToday: boolean;
}

export default function StreakBanner({ streak, totalDays, isFedToday }: StreakBannerProps) {
  return (
    <div className="flex items-center justify-between px-5 py-2.5">
      <div className="flex items-center gap-2">
        <motion.span
          animate={streak > 0 ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
          className="text-xl"
        >
          {streak >= 7 ? "🔥" : streak >= 3 ? "⭐" : "🐾"}
        </motion.span>
        <div>
          <p className="text-xs font-bold text-[#8B5E3C] leading-none">
            {streak > 0 ? `${streak} day streak` : "start your streak!"}
          </p>
          <p className="text-[10px] text-[#C8A080]">{totalDays} total days</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {isFedToday ? (
          <span className="text-xs font-bold text-green-600 bg-green-50 border border-green-200 rounded-full px-2.5 py-0.5">
            ✓ fed today
          </span>
        ) : (
          <span className="text-xs font-bold text-[#E8906A] bg-orange-50 border border-orange-200 rounded-full px-2.5 py-0.5">
            not fed yet
          </span>
        )}
      </div>
    </div>
  );
}
