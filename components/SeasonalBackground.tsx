"use client";

import { useEffect, useRef } from "react";
import { Season, TimePeriod } from "@/types/game";

interface Props {
  season: Season;
  time: TimePeriod;
}

const SKY_GRADIENTS: Record<Season, Record<TimePeriod, [string, string]>> = {
  spring: {
    dawn:      ["#FFD4C2", "#FFF0E0"],
    morning:   ["#B8E4FF", "#E8F8FF"],
    afternoon: ["#87CEEB", "#D4F0FF"],
    evening:   ["#FFB87A", "#FF8C5A"],
    night:     ["#1A2A4A", "#2A3A6A"],
  },
  summer: {
    dawn:      ["#FFE4A0", "#FFF4D0"],
    morning:   ["#60C8F8", "#D0EEFF"],
    afternoon: ["#38A8E8", "#90D4FF"],
    evening:   ["#FF9040", "#FF6030"],
    night:     ["#0A1A3A", "#1A2A5A"],
  },
  autumn: {
    dawn:      ["#E8C090", "#F8E4C0"],
    morning:   ["#D0B87A", "#F0D8A0"],
    afternoon: ["#C8A860", "#E8C880"],
    evening:   ["#E06030", "#C83820"],
    night:     ["#1A1020", "#2A1830"],
  },
  winter: {
    dawn:      ["#C0D8F0", "#E8F0FF"],
    morning:   ["#A8C8E8", "#D8EAF8"],
    afternoon: ["#90B8D8", "#C8DFF0"],
    evening:   ["#6070A0", "#8090C0"],
    night:     ["#080C20", "#101828"],
  },
};

const GRASS_COLORS: Record<Season, string> = {
  spring:  "#7DC87A",
  summer:  "#5AB848",
  autumn:  "#A88040",
  winter:  "#C8D8E0",
};

const PARTICLE_COUNT = 14;

interface Particle {
  x: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
}

function makeParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 6,
    size: 6 + Math.random() * 8,
    drift: (Math.random() - 0.5) * 40,
  }));
}

function SnowParticle({ p }: { p: Particle }) {
  return (
    <div
      className="absolute rounded-full bg-white pointer-events-none"
      style={{
        left: `${p.x}%`,
        top: "-10px",
        width: p.size,
        height: p.size,
        opacity: 0.85,
        animation: `snowfall ${p.duration}s ${p.delay}s linear infinite`,
      }}
    />
  );
}

function PetalParticle({ p }: { p: Particle }) {
  return (
    <div
      className="absolute pointer-events-none text-pink-300"
      style={{
        left: `${p.x}%`,
        top: "-10px",
        fontSize: p.size,
        animation: `petalfall ${p.duration}s ${p.delay}s linear infinite`,
      }}
    >
      🌸
    </div>
  );
}

function LeafParticle({ p }: { p: Particle }) {
  const leaves = ["🍂", "🍁"];
  const leaf = leaves[Math.floor(p.delay) % 2];
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${p.x}%`,
        top: "-10px",
        fontSize: p.size,
        animation: `leaffall ${p.duration}s ${p.delay}s linear infinite`,
      }}
    >
      {leaf}
    </div>
  );
}

export default function SeasonalBackground({ season, time }: Props) {
  const particlesRef = useRef<Particle[]>(makeParticles());
  const [skyTop, skyBottom] = SKY_GRADIENTS[season][time];
  const grassColor = GRASS_COLORS[season];
  const isNight = time === "night";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Sky gradient */}
      <div
        className="absolute inset-0 transition-colors duration-[3000ms]"
        style={{ background: `linear-gradient(to bottom, ${skyTop}, ${skyBottom})` }}
      />

      {/* Sun / Moon */}
      {!isNight ? (
        <div
          className="absolute rounded-full animate-shimmer"
          style={{
            top: time === "evening" ? "65%" : time === "morning" || time === "dawn" ? "55%" : "12%",
            right: time === "evening" ? "8%" : "12%",
            width: 52,
            height: 52,
            background: "radial-gradient(circle, #FFE060 40%, #FFB020 100%)",
            boxShadow: "0 0 30px 10px rgba(255,200,60,0.35)",
            transition: "top 3s, right 3s",
          }}
        />
      ) : (
        <div
          className="absolute"
          style={{
            top: "14%",
            right: "14%",
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "radial-gradient(circle, #FFFAE0 40%, #E8E0B0 100%)",
            boxShadow: "0 0 20px 6px rgba(255,240,180,0.3)",
          }}
        />
      )}

      {/* Stars at night */}
      {isNight && (
        <>
          {[...Array(18)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white animate-shimmer"
              style={{
                top: `${8 + Math.sin(i * 137.5) * 25}%`,
                left: `${(i * 5.5) % 90 + 5}%`,
                width: i % 3 === 0 ? 3 : 2,
                height: i % 3 === 0 ? 3 : 2,
                animationDelay: `${(i * 0.3) % 2}s`,
              }}
            />
          ))}
        </>
      )}

      {/* Clouds */}
      {!isNight && (
        <>
          <div
            className="absolute rounded-full opacity-80"
            style={{
              top: "15%",
              left: "8%",
              width: 90,
              height: 40,
              background: season === "winter" ? "#D8E8F8" : "white",
              filter: "blur(2px)",
            }}
          />
          <div
            className="absolute rounded-full opacity-70"
            style={{
              top: "22%",
              right: "15%",
              width: 70,
              height: 32,
              background: season === "winter" ? "#D8E8F8" : "white",
              filter: "blur(2px)",
            }}
          />
        </>
      )}

      {/* Trees / scenery */}
      <div className="absolute bottom-[28%] left-[4%] flex flex-col items-center">
        <TreeSVG season={season} size={70} />
      </div>
      <div className="absolute bottom-[28%] right-[3%] flex flex-col items-center">
        <TreeSVG season={season} size={55} />
      </div>

      {/* Particles */}
      {season === "winter" && particlesRef.current.map((p, i) => (
        <SnowParticle key={i} p={p} />
      ))}
      {season === "spring" && particlesRef.current.slice(0, 8).map((p, i) => (
        <PetalParticle key={i} p={p} />
      ))}
      {season === "autumn" && particlesRef.current.slice(0, 10).map((p, i) => (
        <LeafParticle key={i} p={p} />
      ))}

      {/* Grass */}
      <div
        className="absolute bottom-0 left-0 right-0 transition-colors duration-[3000ms]"
        style={{
          height: "30%",
          background: `linear-gradient(to bottom, ${grassColor}, ${grassColor}cc)`,
          borderRadius: "60% 60% 0 0 / 20px 20px 0 0",
        }}
      />

      {/* Path / ground detail */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: "40%",
          height: "18%",
          background: season === "winter" ? "#E0E8F0" : "#D4B87A",
          borderRadius: "50% 50% 0 0",
          opacity: 0.35,
        }}
      />
    </div>
  );
}

function TreeSVG({ season, size }: { season: Season; size: number }) {
  const foliageColor =
    season === "spring" ? "#88D468" :
    season === "summer" ? "#4CAF28" :
    season === "autumn" ? "#D46820" :
    "#C8D8E8";

  const trunkColor = season === "winter" ? "#A8A090" : "#8B6540";

  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 60 80">
      {/* Trunk */}
      <rect x="25" y="52" width="10" height="28" rx="4" fill={trunkColor} />
      {/* Foliage */}
      <ellipse cx="30" cy="35" rx="26" ry="30" fill={foliageColor} opacity={0.9} />
      <ellipse cx="30" cy="25" rx="18" ry="20" fill={foliageColor} />
      {season === "spring" && (
        <>
          <circle cx="18" cy="30" r="5" fill="#FFB8D0" opacity="0.7" />
          <circle cx="40" cy="22" r="4" fill="#FFB8D0" opacity="0.7" />
          <circle cx="28" cy="18" r="4" fill="#FFD0E0" opacity="0.7" />
        </>
      )}
      {season === "autumn" && (
        <>
          <ellipse cx="30" cy="35" rx="26" ry="30" fill="#E8A040" opacity="0.4" />
        </>
      )}
      {season === "winter" && (
        <ellipse cx="30" cy="30" rx="20" ry="22" fill="white" opacity="0.4" />
      )}
    </svg>
  );
}
