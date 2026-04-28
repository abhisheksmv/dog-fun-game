"use client";

import { motion } from "framer-motion";

interface InteractionButtonsProps {
  onPlay: () => void;
  onPet: () => void;
  onNap: () => void;
  onDance: () => void;
  disabled?: boolean;
}

const BUTTONS = [
  { id: "play",  emoji: "🎾", label: "Play",  bg: "#E8F4FF", border: "#90C0E8" },
  { id: "pet",   emoji: "✋", label: "Pet",   bg: "#FFF0F4", border: "#F0A8C0" },
  { id: "nap",   emoji: "💤", label: "Nap",   bg: "#F0F0FF", border: "#A8A8E0" },
  { id: "dance", emoji: "💃", label: "Dance", bg: "#FFF0E0", border: "#F0B868" },
] as const;

type ButtonId = typeof BUTTONS[number]["id"];

export default function InteractionButtons({
  onPlay, onPet, onNap, onDance, disabled,
}: InteractionButtonsProps) {
  const handlers: Record<ButtonId, () => void> = {
    play: onPlay, pet: onPet, nap: onNap, dance: onDance,
  };

  return (
    <div className="flex gap-3 justify-center px-4 py-1">
      {BUTTONS.map(({ id, emoji, label, bg, border }) => (
        <motion.button
          key={id}
          whileTap={{ scale: 0.83 }}
          onClick={() => !disabled && handlers[id]()}
          disabled={disabled}
          className="
            flex flex-col items-center justify-center
            w-[68px] h-[60px] rounded-2xl border-2 shadow-sm
            transition-opacity select-none
          "
          style={{
            background: bg,
            borderColor: border,
            opacity: disabled ? 0.4 : 1,
          }}
        >
          <span className="text-2xl leading-none">{emoji}</span>
          <span className="text-[11px] font-bold text-[#8B6040] mt-0.5">{label}</span>
        </motion.button>
      ))}
    </div>
  );
}
