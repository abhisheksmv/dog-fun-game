"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DogSVG from "./DogSVG";
import { BONDHU } from "@/types/game";
import { DogMood } from "@/types/game";
import {
  playWelcome, playBark, playExcitedBark, playWhimper, playLetsGo,
} from "@/lib/sounds";

interface IntroSequenceProps {
  onComplete: () => void;
}

const STEPS: { text: string; sub: string | null; mood: DogMood }[] = [
  { text: "pssst... hey you!! 👀", sub: null, mood: "excited" },
  { text: "my name is Bondhu 🐾", sub: "i've been waiting for you!!", mood: "happy" },
  { text: "come back every day and take care of me...", sub: "i get lonely, you know 🥺", mood: "sad" },
  { text: "and i have a little surprise for you 🎁", sub: "but shh!! it's a secret 🤫", mood: "heart" },
];

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [step, setStep] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [dogVisible, setDogVisible] = useState(false);

  // Dog slides in after a brief pause — play welcome jingle + bark when visible
  useEffect(() => {
    const t = setTimeout(() => {
      setDogVisible(true);
      playWelcome();
      setTimeout(() => playBark(), 600);
    }, 300);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance steps + contextual dog voice (no repeated chime)
  useEffect(() => {
    if (!dogVisible) return;

    // Dog voices per step — no chime, just the dog
    if (step === 1) setTimeout(() => playBark(),         220); // happy intro
    if (step === 2) setTimeout(() => playWhimper(),      280); // sad/lonely
    if (step === 3) setTimeout(() => playExcitedBark(),  350); // surprise!

    if (step >= STEPS.length - 1) {
      const t = setTimeout(() => setShowButton(true), 2200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 2600);
    return () => clearTimeout(t);
  }, [step, dogVisible]);

  function advance() {
    if (showButton) {
      playLetsGo();
      onComplete();
      return;
    }
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    }
  }

  const current = STEPS[step];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: "linear-gradient(160deg, #FFF3E0, #FFE0F0, #E8F0FF)" }}
      onClick={advance}
    >
      {/* Stars / sparkles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-300 pointer-events-none"
          style={{
            top: `${10 + (i * 11) % 70}%`,
            left: `${(i * 13) % 90}%`,
            fontSize: i % 2 === 0 ? 18 : 12,
          }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 1.8 + i * 0.3, repeat: Infinity, repeatDelay: 0.2 }}
        >
          ✨
        </motion.div>
      ))}

      {/* Speech bubble */}
      <div className="mb-4 px-6 w-full max-w-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.92 }}
            transition={{ duration: 0.3 }}
            className="bg-white/95 rounded-3xl px-5 py-4 shadow-lg border-2 border-[#F0D8B8] text-center"
          >
            <p className="font-extrabold text-[#5C3D1E] text-base leading-snug">
              {current.text}
            </p>
            {current.sub && (
              <p className="text-sm text-[#A08060] mt-1.5 font-semibold">{current.sub}</p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bubble tail */}
        <div className="flex justify-center">
          <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[12px] border-t-[#F0D8B8]" />
        </div>
      </div>

      {/* Dog */}
      <AnimatePresence>
        {dogVisible && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", damping: 18, stiffness: 180 }}
          >
            <DogSVG
              bodyColor={BONDHU.bodyColor}
              accentColor={BONDHU.accentColor}
              noseColor={BONDHU.noseColor}
              mood={current.mood}
              size={200}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step dots */}
      <div className="flex gap-2 mt-5 mb-6">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === step ? 20 : 8,
              height: 8,
              background: i <= step ? "#E8A84E" : "#F0DCC8",
            }}
          />
        ))}
      </div>

      {/* CTA button */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", damping: 15, stiffness: 220 }}
            onClick={(e) => { e.stopPropagation(); playLetsGo(); onComplete(); }}
            className="
              px-8 py-4 rounded-3xl
              bg-gradient-to-br from-[#E8A84E] to-[#D47828]
              text-white font-extrabold text-lg
              shadow-xl border-2 border-[#C06820]
              active:scale-95 transition-transform
            "
          >
            let&apos;s go!! 🐾
          </motion.button>
        )}
      </AnimatePresence>

      {/* Tap hint */}
      {!showButton && (
        <p className="absolute bottom-10 text-xs text-[#C8A080] font-semibold animate-pulse">
          tap anywhere to continue
        </p>
      )}
    </motion.div>
  );
}
