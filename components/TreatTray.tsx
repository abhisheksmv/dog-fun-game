"use client";

import { motion, PanInfo } from "framer-motion";
import { TreatType } from "@/types/game";
import clsx from "clsx";

interface TreatTrayProps {
  remaining: number;
  selected: TreatType | null;
  onSelect: (t: TreatType) => void;
  onDragStart: (t: TreatType) => void;
  onDragMove: (point: { x: number; y: number } | null) => void;
  onDrop: (t: TreatType, point: { x: number; y: number }) => void;
  disabled: boolean;
}

const TREATS: { type: TreatType; emoji: string; label: string; color: string }[] = [
  { type: "bone",   emoji: "🦴", label: "Bone",   color: "#F5E6D0" },
  { type: "meat",   emoji: "🍖", label: "Meat",   color: "#FFD4C0" },
  { type: "fish",   emoji: "🐟", label: "Fish",   color: "#C8E8FF" },
  { type: "cookie", emoji: "🍪", label: "Cookie", color: "#FFE8C0" },
];

export default function TreatTray({
  remaining, selected, onSelect,
  onDragStart, onDragMove, onDrop,
  disabled,
}: TreatTrayProps) {
  return (
    <div className="w-full px-4 pb-safe">
      {/* Daily treats remaining indicator */}
      <div className="flex items-center justify-center gap-1.5 mb-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ scale: i < remaining ? 1 : 0.7, opacity: i < remaining ? 1 : 0.3 }}
            transition={{ duration: 0.3 }}
            className="text-xl"
          >
            {i < remaining ? "🐾" : "·"}
          </motion.div>
        ))}
        <span className="text-xs font-bold text-[#B08060] ml-1">
          {remaining > 0
            ? `${remaining} treat${remaining > 1 ? "s" : ""} left today`
            : "all fed today! 🌙"}
        </span>
      </div>

      {/* Hint */}
      {remaining > 0 && !disabled && (
        <p className="text-center text-[11px] text-[#C8A080] font-semibold mb-2">
          tap to select · or drag to Bondhu 🐾
        </p>
      )}

      {/* Treat buttons */}
      <div className="flex gap-3 justify-center">
        {TREATS.map(({ type, emoji, label, color }) => {
          const isSelected = selected === type;
          const isDisabled = disabled || remaining <= 0;

          return (
            <motion.button
              key={type}
              // ── Drag-to-feed ──────────────────────────────────────────
              drag={!isDisabled}
              dragSnapToOrigin
              dragElastic={0.75}
              dragMomentum={false}
              dragTransition={{ bounceStiffness: 340, bounceDamping: 22 }}
              whileDrag={{ scale: 1.55, zIndex: 100, cursor: "grabbing", boxShadow: "0 8px 28px rgba(0,0,0,0.22)" }}
              onDragStart={() => onDragStart(type)}
              onDrag={(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => onDragMove(info.point)}
              onDragEnd={(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
                onDragMove(null);
                onDrop(type, info.point);
              }}
              // ── Tap-to-select ─────────────────────────────────────────
              whileTap={{ scale: 0.88 }}
              onClick={() => !isDisabled && onSelect(type)}
              className={clsx(
                "treat-btn flex flex-col items-center justify-center",
                "w-[66px] h-[62px] rounded-2xl border-2 shadow-sm",
                "transition-all duration-150 select-none",
                isSelected
                  ? "border-[#E8A84E] shadow-[0_0_0_3px_rgba(232,168,78,0.4)] scale-110"
                  : "border-[#E8D8C0]",
                isDisabled ? "opacity-40 pointer-events-none" : "opacity-100"
              )}
              style={{ background: color, position: "relative", touchAction: "none" }}
              aria-label={`Give ${label} treat`}
              disabled={isDisabled}
            >
              <span className="text-2xl leading-none">{emoji}</span>
              <span className="text-[10px] font-bold text-[#8B6040] mt-0.5">{label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
