"use client";

import { motion, AnimatePresence } from "framer-motion";

interface RewardModalProps {
  visible: boolean;
  onClose: () => void;
  isNewUnlock: boolean;
}

export default function RewardModal({
  visible,
  onClose,
  isNewUnlock,
}: RewardModalProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(4px)",
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 220 }}
            className="bg-white rounded-3xl p-7 max-w-sm w-full text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Confetti */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl mb-3 flex justify-center gap-2"
            >
              🎉 🐾 🎊
            </motion.div>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-extrabold text-[#5C3D1E] mb-3"
            >
              {isNewUnlock ? "you did it!! 🎁" : "surprise unlocked!! 🎁"}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="
                py-6 px-4 rounded-2xl mb-5
                bg-gradient-to-br from-[#FFF0E0] to-[#FFE0C8]
                border-2 border-[#F0C090]
              "
            >
              <motion.div
                animate={{ rotate: [-4, 4, -4], scale: [1, 1.08, 1] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
                className="text-6xl mb-3"
              >
                🎁
              </motion.div>
              <p className="font-extrabold text-[#5C3D1E] text-lg leading-snug">
                you have a surprise gift waiting for you today!!
              </p>
              <p className="text-sm text-[#A07850] mt-2 leading-relaxed">
                you showed up every single day and fed me with so much love 🐾
                <br />
                ask your special someone for it 💛
              </p>
            </motion.div>

            <p className="text-xs text-[#C8A080] mb-5">
              🐾 bondhu loves you so so much 🐾
            </p>

            <button
              onClick={onClose}
              className="text-sm font-bold text-[#A08060] underline underline-offset-2"
            >
              close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
