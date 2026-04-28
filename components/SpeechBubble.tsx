"use client";

import { AnimatePresence, motion } from "framer-motion";

interface SpeechBubbleProps {
  message: string;
  visible: boolean;
  align?: "left" | "center" | "right";
}

export default function SpeechBubble({ message, visible, align = "center" }: SpeechBubbleProps) {
  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key={message}
          initial={{ opacity: 0, scale: 0.85, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: -6 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="relative"
        >
          {/* Bubble */}
          <div
            className={`
              bg-white/95 backdrop-blur-sm border-2 border-[#F0D8B8]
              rounded-2xl px-4 py-2.5 shadow-md
              text-[#5C3D1E] font-nunito font-bold text-sm leading-snug
              max-w-[240px] text-center mx-auto
            `}
          >
            {message}
          </div>
          {/* Tail of bubble pointing down */}
          <div
            className={`
              absolute bottom-[-10px] left-1/2 -translate-x-1/2
              w-0 h-0
              border-l-[8px] border-l-transparent
              border-r-[8px] border-r-transparent
              border-t-[10px] border-t-[#F0D8B8]
            `}
          />
          <div
            className={`
              absolute bottom-[-8px] left-1/2 -translate-x-1/2
              w-0 h-0
              border-l-[7px] border-l-transparent
              border-r-[7px] border-r-transparent
              border-t-[9px] border-t-white
            `}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
