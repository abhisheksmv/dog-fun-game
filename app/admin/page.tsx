"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loadGameState, GAME_CONFIG } from "@/lib/gameState";
import { GameState } from "@/types/game";
import { format, subDays } from "date-fns";

const CORRECT_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN ?? "bondhu";

export default function AdminPage() {
  const [pin, setPin] = useState("");
  const [authed, setAuthed] = useState(false);
  const [wrongPin, setWrongPin] = useState(false);
  const [state, setState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(false);

  function tryPin() {
    if (pin.trim().toLowerCase() === CORRECT_PIN.toLowerCase()) {
      setAuthed(true);
      setWrongPin(false);
      setLoading(true);
      loadGameState()
        .then((gs) => { setState(gs); setLoading(false); })
        .catch(() => setLoading(false));
    } else {
      setWrongPin(true);
      setTimeout(() => setWrongPin(false), 1500);
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex flex-col items-center justify-center p-8 gap-6">
        <div className="text-5xl">🐾</div>
        <h1 className="text-xl font-extrabold text-[#5C3D1E]">Admin dashboard</h1>
        <p className="text-sm text-[#A08060] text-center">
          enter the secret PIN to see how the dogs are doing
        </p>
        <motion.div
          animate={wrongPin ? { x: [-8, 8, -8, 8, 0] } : {}}
          transition={{ duration: 0.35 }}
          className="w-full max-w-xs flex flex-col gap-3"
        >
          <input
            type="password"
            placeholder="secret PIN..."
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && tryPin()}
            className={`
              w-full rounded-2xl border-2 px-4 py-3
              text-[#5C3D1E] font-bold text-center text-lg
              outline-none transition-all
              ${wrongPin ? "border-red-400 bg-red-50" : "border-[#F0D0A0] bg-white focus:border-[#E8A84E]"}
            `}
          />
          <button
            onClick={tryPin}
            className="
              w-full py-3 rounded-2xl
              bg-gradient-to-br from-[#E8A84E] to-[#D47828]
              text-white font-extrabold text-base shadow-md
              active:scale-95 transition-transform
            "
          >
            enter
          </button>
          {wrongPin && (
            <p className="text-center text-xs text-red-500 font-bold">
              wrong PIN — try again 🐾
            </p>
          )}
        </motion.div>
      </div>
    );
  }

  if (loading || !state) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          className="text-4xl"
        >
          🐾
        </motion.div>
      </div>
    );
  }

  const pct = Math.min((state.totalTreatsGiven / GAME_CONFIG.REWARD_THRESHOLD) * 100, 100);
  const remaining = Math.max(GAME_CONFIG.REWARD_THRESHOLD - state.totalTreatsGiven, 0);

  // Build last-14-day calendar
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = format(subDays(new Date(), 13 - i), "yyyy-MM-dd");
    const record = state.feedingHistory[d];
    return { date: d, treats: record?.treatsGiven ?? 0 };
  });

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-12">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-[#F0DCC8] px-5 py-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div>
            <h1 className="text-lg font-extrabold text-[#5C3D1E]">🐾 Admin — Dog Tracker</h1>
            <p className="text-xs text-[#A08060]">your girlfriend&apos;s feeding progress</p>
          </div>
          <button
            onClick={() => { setAuthed(false); setPin(""); setState(null); }}
            className="text-xs text-[#B08060] underline"
          >
            log out
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto px-5 pt-6 space-y-5">

        {/* Reward status */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className={`
            rounded-3xl p-5 text-center
            ${state.rewardUnlocked
              ? "bg-gradient-to-br from-[#FFE0A0] to-[#FFB860] border-2 border-[#E8906A]"
              : "bg-white border-2 border-[#F0DCC8]"}
          `}
        >
          {state.rewardUnlocked ? (
            <>
              <div className="text-4xl mb-2">🎁✨</div>
              <p className="font-extrabold text-[#5C3D1E] text-lg">Reward Unlocked!</p>
              <p className="text-sm text-[#8B5E3C] mt-1">
                unlocked on {state.rewardUnlockedDate ?? "—"}
              </p>
              <p className="text-xs text-[#A07050] mt-2">
                time to give her the kurta! 👘
              </p>
            </>
          ) : (
            <>
              <div className="text-3xl mb-2">🎁</div>
              <p className="font-extrabold text-[#5C3D1E]">Reward not yet unlocked</p>
              <p className="text-sm text-[#A08060] mt-1">
                {remaining} more treat{remaining !== 1 ? "s" : ""} to go
              </p>
            </>
          )}
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-5 border-2 border-[#F0DCC8]"
        >
          <div className="flex justify-between mb-2">
            <span className="font-bold text-[#8B5E3C] text-sm">Total treats given</span>
            <span className="font-extrabold text-[#E8A84E]">
              {state.totalTreatsGiven} / {GAME_CONFIG.REWARD_THRESHOLD}
            </span>
          </div>
          <div className="h-4 w-full bg-[#F0DCC8] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #F5A84E, #E86868)" }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <p className="text-xs text-[#C8A080] mt-1 text-right">{pct.toFixed(0)}% complete</p>
        </motion.div>

        {/* Key stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-3 gap-3"
        >
          {[
            { label: "streak", value: `${state.currentStreak}d`, emoji: state.currentStreak >= 7 ? "🔥" : "⭐" },
            { label: "total days", value: state.totalDaysPlayed, emoji: "📅" },
            { label: "last fed", value: state.lastFeedDate ? state.lastFeedDate.slice(5) : "never", emoji: "🐾" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-3 text-center border-2 border-[#F0DCC8]">
              <div className="text-xl">{s.emoji}</div>
              <div className="font-extrabold text-[#5C3D1E] text-base">{s.value}</div>
              <div className="text-[10px] text-[#B09070] font-semibold">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* 14-day calendar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-5 border-2 border-[#F0DCC8]"
        >
          <h2 className="font-extrabold text-[#5C3D1E] mb-3 text-sm">Last 14 days</h2>
          <div className="grid grid-cols-7 gap-1.5">
            {days.map(({ date, treats }) => {
              const isToday = date === format(new Date(), "yyyy-MM-dd");
              const full = treats >= GAME_CONFIG.DAILY_TREAT_LIMIT;
              const partial = treats > 0 && !full;
              const day = date.slice(8);

              return (
                <div
                  key={date}
                  className={`
                    aspect-square rounded-xl flex flex-col items-center justify-center
                    border-2 text-xs font-bold
                    ${isToday ? "border-[#E8A84E]" : "border-transparent"}
                    ${full ? "bg-[#E8A84E] text-white" : partial ? "bg-[#FFF0D0] text-[#8B6040]" : "bg-[#F8F0E8] text-[#C8B0A0]"}
                  `}
                  title={`${date}: ${treats} treat${treats !== 1 ? "s" : ""}`}
                >
                  <span className="text-[10px]">{day}</span>
                  <span className="text-base leading-none">
                    {full ? "🐾" : partial ? "·" : ""}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex gap-3 mt-3 text-[10px] text-[#B09070]">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#E8A84E] inline-block" /> fully fed</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#FFF0D0] border border-[#E8D0A8] inline-block" /> partial</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#F8F0E8] inline-block" /> missed</span>
          </div>
        </motion.div>

        {/* Unlocked outfits */}
        {state.unlockedOutfits.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-3xl p-5 border-2 border-[#F0DCC8]"
          >
            <h2 className="font-extrabold text-[#5C3D1E] mb-2 text-sm">Outfits unlocked 🎉</h2>
            <div className="flex gap-2 flex-wrap">
              {state.unlockedOutfits.map((o) => (
                <span key={o} className="text-xs bg-[#FFF0D0] border border-[#E8C890] rounded-full px-3 py-1 font-bold text-[#8B6040]">
                  🎩 {o}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Config info */}
        <div className="text-center text-xs text-[#C8B0A0] pb-4">
          daily limit: {GAME_CONFIG.DAILY_TREAT_LIMIT} treats •
          reward at: {GAME_CONFIG.REWARD_THRESHOLD} total treats
        </div>
      </div>
    </div>
  );
}
