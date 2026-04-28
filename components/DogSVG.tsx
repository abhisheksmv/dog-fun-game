"use client";

import { useRef } from "react";
import clsx from "clsx";
import { DogMood } from "@/types/game";

interface DogSVGProps {
  bodyColor: string;
  accentColor: string;
  noseColor: string;
  mood: DogMood;
  hasPartyOutfit?: boolean;
  isBeingFed?: boolean;  // treat is hovering over dog during drag
  size?: number;
  onPet?: () => void;
  onBellyRub?: () => void;
}

function lighten(hex: string, amount = 30): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16) + amount);
  const g = Math.min(255, ((n >> 8) & 0xff) + amount);
  const b = Math.min(255, (n & 0xff) + amount);
  return `rgb(${r},${g},${b})`;
}

function Eyes({ mood, bodyColor, isBeingFed }: { mood: DogMood; bodyColor: string; isBeingFed?: boolean }) {
  // Wide eager eyes when treat is being dragged over dog
  if (isBeingFed) {
    return (
      <>
        <circle cx="73" cy="80" r="14" fill="#1A1A1A" />
        <circle cx="78" cy="74" r="6.5" fill="white" />
        <circle cx="80" cy="72" r="2.5" fill="white" />
        <circle cx="70" cy="79" r="2" fill="white" opacity="0.65" />
        <circle cx="119" cy="80" r="14" fill="#1A1A1A" />
        <circle cx="124" cy="74" r="6.5" fill="white" />
        <circle cx="126" cy="72" r="2.5" fill="white" />
        <circle cx="116" cy="79" r="2" fill="white" opacity="0.65" />
        <ellipse cx="55" cy="93" rx="14" ry="10" fill="#FFB0B0" opacity="0.55" />
        <ellipse cx="137" cy="93" rx="14" ry="10" fill="#FFB0B0" opacity="0.55" />
      </>
    );
  }
  if (mood === "sleepy") {
    return (
      <>
        <ellipse cx="73" cy="83" rx="11" ry="6" fill="#1A1A1A" />
        <ellipse cx="73" cy="77" rx="11" ry="4" fill={bodyColor} />
        <ellipse cx="119" cy="83" rx="11" ry="6" fill="#1A1A1A" />
        <ellipse cx="119" cy="77" rx="11" ry="4" fill={bodyColor} />
        <circle cx="76" cy="83" r="3" fill="white" opacity="0.55" />
        <circle cx="122" cy="83" r="3" fill="white" opacity="0.55" />
      </>
    );
  }
  if (mood === "happy" || mood === "eating" || mood === "dancing") {
    return (
      <>
        <path d="M62,82 Q73,72 84,82" stroke="#1A1A1A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M108,82 Q119,72 130,82" stroke="#1A1A1A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <ellipse cx="55" cy="93" rx="13" ry="9" fill="#FFB0B0" opacity="0.45" />
        <ellipse cx="137" cy="93" rx="13" ry="9" fill="#FFB0B0" opacity="0.45" />
      </>
    );
  }
  if (mood === "heart") {
    return (
      <>
        <text x="73" y="89" textAnchor="middle" fontSize="20" fill="#FF6B8A">♥</text>
        <text x="119" y="89" textAnchor="middle" fontSize="20" fill="#FF6B8A">♥</text>
        <ellipse cx="55" cy="96" rx="13" ry="9" fill="#FFB0B0" opacity="0.5" />
        <ellipse cx="137" cy="96" rx="13" ry="9" fill="#FFB0B0" opacity="0.5" />
      </>
    );
  }
  if (mood === "sad") {
    return (
      <>
        <circle cx="73" cy="82" r="13" fill="#1A1A1A" />
        <circle cx="77" cy="77" r="6" fill="white" />
        <circle cx="79" cy="75" r="2.5" fill="white" />
        <circle cx="119" cy="82" r="13" fill="#1A1A1A" />
        <circle cx="123" cy="77" r="6" fill="white" />
        <circle cx="125" cy="75" r="2.5" fill="white" />
        <path d="M67,93 Q65,100 68,104 Q71,100 69,93 Z" fill="#A8D8FF" opacity="0.75" />
        <path d="M113,93 Q111,100 114,104 Q117,100 115,93 Z" fill="#A8D8FF" opacity="0.75" />
      </>
    );
  }
  if (mood === "belly") {
    return (
      <>
        <path d="M62,80 Q73,70 84,80" stroke="#1A1A1A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M108,80 Q119,70 130,80" stroke="#1A1A1A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <ellipse cx="55" cy="91" rx="13" ry="9" fill="#FFB0B0" opacity="0.5" />
        <ellipse cx="137" cy="91" rx="13" ry="9" fill="#FFB0B0" opacity="0.5" />
      </>
    );
  }
  const r = mood === "excited" || mood === "fetching" ? 14 : 12;
  return (
    <>
      <circle cx="73" cy="82" r={r} fill="#1A1A1A" />
      <circle cx="77" cy="77" r={r * 0.4} fill="white" />
      <circle cx="79" cy="75" r={r * 0.17} fill="white" />
      <circle cx="119" cy="82" r={r} fill="#1A1A1A" />
      <circle cx="123" cy="77" r={r * 0.4} fill="white" />
      <circle cx="125" cy="75" r={r * 0.17} fill="white" />
      {(mood === "excited" || mood === "fetching") && (
        <>
          <ellipse cx="55" cy="93" rx="13" ry="9" fill="#FFB0B0" opacity="0.4" />
          <ellipse cx="137" cy="93" rx="13" ry="9" fill="#FFB0B0" opacity="0.4" />
        </>
      )}
    </>
  );
}

function Eyebrows({ mood, accentColor }: { mood: DogMood; accentColor: string }) {
  if (mood === "sad") {
    return (
      <>
        <path d="M63,69 Q73,66 82,70" stroke={accentColor} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M110,70 Q119,66 129,69" stroke={accentColor} strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    );
  }
  if (["excited", "happy", "dancing", "fetching"].includes(mood)) {
    return (
      <>
        <path d="M63,65 Q73,60 83,63" stroke={accentColor} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M109,63 Q119,60 129,65" stroke={accentColor} strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <path d="M63,67 Q73,63 83,66" stroke={accentColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M109,66 Q119,63 129,67" stroke={accentColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  );
}

function Tongue({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <g>
      <path d="M86,112 Q96,125 106,112 Q106,122 96,124 Q86,122 86,112 Z" fill="#FF8888" />
      <line x1="96" y1="116" x2="96" y2="123" stroke="#FF6060" strokeWidth="1.5" opacity="0.6" />
    </g>
  );
}

// ─── Lying-down / napping pose ────────────────────────────────────────────────
function NappingDog({ bodyColor, accentColor, noseColor }: {
  bodyColor: string; accentColor: string; noseColor: string;
}) {
  const snoutColor = lighten(bodyColor, 22);
  return (
    <>
      <ellipse cx="96" cy="220" rx="82" ry="9" fill="rgba(0,0,0,0.07)" />
      <ellipse cx="122" cy="183" rx="68" ry="33" fill={bodyColor} />
      <ellipse cx="115" cy="191" rx="28" ry="19" fill={snoutColor} opacity="0.4" />
      {/* Tail curled at right */}
      <path
        d="M182,170 C196,154 191,141 179,146 C171,150 171,163 182,170"
        stroke={accentColor} strokeWidth="10" fill="none" strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="55" cy="170" r="44" fill={bodyColor} />
      {/* Left ear */}
      <path
        d="M33,137 C14,144 10,166 24,178 C31,183 47,181 51,171 C55,161 44,136 33,137 Z"
        fill={accentColor}
      />
      {/* Right ear (partially behind head) */}
      <path
        d="M76,135 C90,142 93,162 80,172 C73,177 61,175 59,167 C57,159 63,136 76,135 Z"
        fill={accentColor} opacity="0.7"
      />
      <ellipse cx="38" cy="177" rx="12" ry="8" fill="#FFB0B0" opacity="0.35" />
      <ellipse cx="22" cy="182" rx="22" ry="16" fill={snoutColor} />
      <path d="M12,174 Q22,168 32,174 Q27,182 22,182 Q17,182 12,174 Z" fill={noseColor} />
      {/* Closed eyes */}
      <path d="M40,162 Q55,156 70,162" stroke="#1A1A1A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M40,164 Q55,158 70,164" stroke="#1A1A1A" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.25" />
      {/* Relaxed smile */}
      <path d="M13,186 Q22,191 31,186" stroke={noseColor} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Zzz */}
      <text x="82" y="140" fontSize="13" fill="#90A8D8" fontWeight="bold" opacity="0.9">z</text>
      <text x="97" y="124" fontSize="17" fill="#90A8D8" fontWeight="bold" opacity="0.75">z</text>
      <text x="115" y="106" fontSize="21" fill="#90A8D8" fontWeight="bold" opacity="0.6">z</text>
      {/* Front paw stretched forward */}
      <path d="M30,200 C20,204 11,207 7,210" stroke={bodyColor} strokeWidth="14" fill="none" strokeLinecap="round" />
      <ellipse cx="6" cy="210" rx="11" ry="7" fill={accentColor} />
      {/* Back legs (bumps) */}
      <ellipse cx="170" cy="204" rx="18" ry="11" fill={accentColor} opacity="0.55" />
      <ellipse cx="150" cy="210" rx="14" ry="9" fill={accentColor} opacity="0.4" />
    </>
  );
}

// ─── Sitting pose (all non-napping moods) ─────────────────────────────────────
function SittingDog({ bodyColor, accentColor, noseColor, mood, hasPartyOutfit, tailClass, isBeingFed }: {
  bodyColor: string; accentColor: string; noseColor: string;
  mood: DogMood; hasPartyOutfit: boolean; tailClass: string; isBeingFed: boolean;
}) {
  const snoutColor = lighten(bodyColor, 22);
  const showTongue = ["happy", "eating", "belly", "dancing"].includes(mood);
  const isDancing = mood === "dancing";

  return (
    <>
      {/* Tail (behind body) */}
      <g className={tailClass} style={{ transformOrigin: "153px 158px" }}>
        <path
          d="M153,158 C172,146 182,128 170,110 C165,102 158,103 155,109"
          stroke={accentColor} strokeWidth="13" fill="none" strokeLinecap="round"
        />
        <circle cx="157" cy="107" r="8" fill={accentColor} />
      </g>

      {/* Body */}
      <ellipse cx="96" cy="170" rx="62" ry="50" fill={bodyColor} />
      <ellipse cx="96" cy="180" rx="26" ry="20" fill={snoutColor} opacity="0.45" />

      {/* Head */}
      <circle cx="96" cy="84" r="56" fill={bodyColor} />

      {/* Ears */}
      <path
        d="M50,46 C22,52 18,85 32,106 C39,118 57,120 67,108 C77,97 74,62 50,46 Z"
        fill={accentColor}
      />
      <path
        d="M142,46 C170,52 174,85 160,106 C153,118 135,120 125,108 C115,97 118,62 142,46 Z"
        fill={accentColor}
      />

      <Eyebrows mood={mood} accentColor={accentColor} />
      <Eyes mood={mood} bodyColor={bodyColor} isBeingFed={isBeingFed} />

      {/* Snout */}
      <ellipse cx="96" cy="105" rx="30" ry="22" fill={snoutColor} />
      <path d="M85,96 Q96,90 107,96 Q102,106 96,106 Q90,106 85,96 Z" fill={noseColor} />
      <ellipse cx="90" cy="96" rx="4" ry="2.5" fill="rgba(255,255,255,0.25)" />

      {isBeingFed ? (
        /* Wide open eager mouth when treat is hovering over dog */
        <g>
          <path d="M78,110 Q96,126 114,110 Q114,122 96,127 Q78,122 78,110 Z" fill="#FF9090" />
          <line x1="96" y1="114" x2="96" y2="125" stroke="#FF6060" strokeWidth="1.5" opacity="0.55" />
        </g>
      ) : (
        <>
          {!showTongue && (
            <path d="M83,112 Q96,122 109,112" stroke={noseColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          )}
          <Tongue visible={showTongue} />
        </>
      )}

      {/* Legs */}
      {!isDancing ? (
        <>
          <path d="M62,205 C62,212 59,222 62,230" stroke={bodyColor} strokeWidth="22" fill="none" strokeLinecap="round" />
          <ellipse cx="62" cy="230" rx="15" ry="9" fill={accentColor} />
          <path d="M130,205 C130,212 133,222 130,230" stroke={bodyColor} strokeWidth="22" fill="none" strokeLinecap="round" />
          <ellipse cx="130" cy="230" rx="15" ry="9" fill={accentColor} />
        </>
      ) : (
        <>
          {/* Raised paws for dancing */}
          <path d="M50,185 C34,168 24,153 32,141" stroke={bodyColor} strokeWidth="19" fill="none" strokeLinecap="round" />
          <ellipse cx="30" cy="138" rx="14" ry="9" fill={accentColor} transform="rotate(-28,30,138)" />
          <path d="M142,185 C158,168 168,153 160,141" stroke={bodyColor} strokeWidth="19" fill="none" strokeLinecap="round" />
          <ellipse cx="162" cy="138" rx="14" ry="9" fill={accentColor} transform="rotate(28,162,138)" />
          {/* Short back legs */}
          <path d="M72,215 C72,220 70,226 72,232" stroke={bodyColor} strokeWidth="18" fill="none" strokeLinecap="round" />
          <path d="M120,215 C120,220 122,226 120,232" stroke={bodyColor} strokeWidth="18" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Party hat */}
      {hasPartyOutfit && (
        <g>
          <path d="M96,24 L80,56 L112,56 Z" fill="#FF6B8A" />
          <path d="M96,24 L82,50 L110,50 Z" fill="#FFD700" opacity="0.65" />
          <circle cx="96" cy="22" r="4.5" fill="#FFD700" />
          <path d="M80,56 L112,56" stroke="#FF6B8A" strokeWidth="4" />
        </g>
      )}
    </>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function DogSVG({
  bodyColor, accentColor, noseColor,
  mood, hasPartyOutfit = false, isBeingFed = false,
  size = 200, onPet, onBellyRub,
}: DogSVGProps) {
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isNapping = mood === "napping";

  const tailClass = clsx({
    "tail-wag": ["happy", "excited", "fetching", "dancing"].includes(mood),
    "tail-wag-slow": mood === "idle" || mood === "heart",
    "tail-still": isNapping || mood === "sleepy" || mood === "sad",
  });

  const bodyClass = clsx({
    "dog-bounce": mood === "excited" || mood === "fetching" || mood === "dancing",
    "dog-wiggle": mood === "eating",
    "dog-breathe-slow": mood === "sleepy",
    "dog-breathe": mood === "idle" || mood === "happy",
  });

  function handlePointerDown() {
    pressTimer.current = setTimeout(() => onBellyRub?.(), 550);
  }
  function handlePointerUp() {
    if (pressTimer.current) clearTimeout(pressTimer.current);
  }
  function handleTap() {
    if (pressTimer.current) clearTimeout(pressTimer.current);
    onPet?.();
  }

  return (
    <svg
      viewBox="0 0 192 230"
      width={size}
      height={size * (230 / 192)}
      style={{ overflow: "visible", cursor: "pointer", touchAction: "none" }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={handleTap}
      aria-label="Tap to pet, hold for belly rub"
    >
      {isNapping ? (
        <NappingDog bodyColor={bodyColor} accentColor={accentColor} noseColor={noseColor} />
      ) : (
        <g className={bodyClass}>
          <SittingDog
            bodyColor={bodyColor}
            accentColor={accentColor}
            noseColor={noseColor}
            mood={mood}
            hasPartyOutfit={hasPartyOutfit}
            tailClass={tailClass}
            isBeingFed={isBeingFed}
          />
        </g>
      )}
    </svg>
  );
}
