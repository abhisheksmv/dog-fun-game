"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playReward } from "@/lib/sounds";

// ✏️ EDIT THIS — she'll read this at the halfway point (≈ 11 treats)
const LETTER_FROM = "Abhishek";   // your name at the bottom
const LETTER_BODY = `you've been coming back every single day
to take care of Bondhu.

he's not the only one who notices. 🐾

i'm so lucky to have someone as patient
and loving as you in my life.

keep going — your surprise is almost here.
and so am i. 💛`;

export default function LoveLetterModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (visible) setTimeout(() => playReward(), 500);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          style={{
            background: "rgba(50,15,10,0.84)",
            backdropFilter: "blur(8px)",
          }}
          onClick={onClose}
        >
          {/* Floating hearts background */}
          {[...Array(7)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none text-xl select-none"
              style={{ left: `${8 + i * 13}%`, bottom: "8%" }}
              animate={{ y: [0, -220], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 3.2 + i * 0.35,
                delay: i * 0.28,
                repeat: Infinity,
                repeatDelay: 0.5,
              }}
            >
              {i % 2 === 0 ? "💛" : "🌸"}
            </motion.div>
          ))}

          {/* Letter card */}
          <motion.div
            initial={{ scale: 0.72, y: 60, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.82, y: 30, opacity: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 200, delay: 0.12 }}
            className="relative w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Envelope icon floating above card */}
            <motion.div
              className="flex justify-center mb-[-16px] relative z-10"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-5xl drop-shadow-lg">💌</span>
            </motion.div>

            {/* Paper */}
            <div
              className="rounded-3xl px-7 pt-9 pb-6 shadow-2xl border-2 border-[#F5D9A8]"
              style={{
                background: "linear-gradient(160deg, #FFFDF5 0%, #FFF8E8 60%, #FFF4DC 100%)",
              }}
            >
              {/* From label */}
              <p className="text-center text-[10px] font-bold text-[#C8A060] tracking-widest uppercase mb-5">
                a note for you 💛
              </p>

              {/* Decorative line */}
              <div className="flex items-center gap-2 mb-5">
                <div className="flex-1 h-px bg-[#EDD8A8]" />
                <span className="text-sm">🌸</span>
                <div className="flex-1 h-px bg-[#EDD8A8]" />
              </div>

              {/* Letter body */}
              <p
                className="text-[#5C3D1E] text-[15px] leading-relaxed whitespace-pre-line text-center font-semibold"
              >
                {LETTER_BODY}
              </p>

              {/* Signature */}
              <p className="text-right text-sm font-extrabold text-[#A07040] mt-5 mr-2">
                — {LETTER_FROM} 🐾
              </p>

              {/* Bottom divider */}
              <div className="flex items-center gap-2 mt-5 mb-4">
                <div className="flex-1 h-px bg-[#EDD8A8]" />
                <span className="text-sm">✨</span>
                <div className="flex-1 h-px bg-[#EDD8A8]" />
              </div>

              {/* Close button */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={onClose}
                className="w-full py-3.5 rounded-2xl font-extrabold text-white text-sm shadow-md"
                style={{
                  background: "linear-gradient(90deg, #E8A84E, #D47828)",
                }}
              >
                hold onto this 💛
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
