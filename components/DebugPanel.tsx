"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { saveGameState, getInitialState, GAME_CONFIG } from "@/lib/gameState";
import { GameState, TimePeriod, Season } from "@/types/game";
import { format, subDays } from "date-fns";

interface DebugPanelProps {
  state: GameState;
  onStateChange: (s: GameState) => void;
  timeOverride: TimePeriod | null;
  seasonOverride: Season | null;
  onTimeOverride: (t: TimePeriod | null) => void;
  onSeasonOverride: (s: Season | null) => void;
  onShowIntro: () => void;
  onShowReward: () => void;
  onShowLoveLetter: () => void;
}

export default function DebugPanel({
  state, onStateChange,
  timeOverride, seasonOverride,
  onTimeOverride, onSeasonOverride,
  onShowIntro, onShowReward, onShowLoveLetter,
}: DebugPanelProps) {
  const [open, setOpen] = useState(false);

  async function apply(next: Partial<GameState>) {
    const ns = { ...state, ...next };
    await saveGameState(ns);
    onStateChange(ns);
  }

  const today = format(new Date(), "yyyy-MM-dd");
  const twoDaysAgo = format(subDays(new Date(), 2), "yyyy-MM-dd");
  const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");

  return (
    <div className="fixed bottom-4 left-4 z-[200]">
      {/* Toggle button */}
      <motion.button
        whileTap={{ scale: 0.88 }}
        onClick={() => setOpen((p) => !p)}
        className="
          w-10 h-10 rounded-full
          bg-black/70 text-white text-sm font-bold
          flex items-center justify-center
          shadow-lg border border-white/20
        "
        title="Debug panel"
      >
        🛠
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            className="
              absolute bottom-12 left-0
              w-72 bg-black/90 text-white rounded-2xl
              p-4 shadow-2xl border border-white/10
              text-xs font-mono
              max-h-[80vh] overflow-y-auto
            "
          >
            <p className="text-yellow-400 font-bold text-sm mb-3">🛠 Debug Panel</p>

            {/* Current state summary */}
            <div className="bg-white/10 rounded-lg p-2 mb-3 space-y-0.5 text-[10px]">
              <p>treats: <span className="text-green-300">{state.totalTreatsGiven}/{GAME_CONFIG.REWARD_THRESHOLD}</span></p>
              <p>streak: <span className="text-green-300">{state.currentStreak}</span></p>
              <p>lastFeed: <span className="text-green-300">{state.lastFeedDate ?? "never"}</span></p>
              <p>reward: <span className={state.rewardUnlocked ? "text-yellow-300" : "text-red-300"}>{String(state.rewardUnlocked)}</span></p>
              <p>outfits: <span className="text-green-300">[{state.unlockedOutfits.join(",")}]</span></p>
              <p>welcome: <span className="text-green-300">{String(state.hasSeenWelcome)}</span></p>
            </div>

            {/* ── Progress / reward ── */}
            <Section title="Progress">
              <Btn label="Fill → trigger reward" onClick={() => apply({
                totalTreatsGiven: GAME_CONFIG.REWARD_THRESHOLD,
                rewardUnlocked: true,
                rewardUnlockedDate: today,
              })} color="yellow" />
              <Btn label="Half-way (resets letter flag)" onClick={() => apply({
                totalTreatsGiven: Math.ceil(GAME_CONFIG.REWARD_THRESHOLD / 2),
                rewardUnlocked: false,
                hasSeenHalfwayLetter: false,
              })} />
              <Btn label="Show love letter 💌" onClick={onShowLoveLetter} color="pink" />
              <Btn label="Almost there (90%)" onClick={() => apply({
                totalTreatsGiven: Math.floor(GAME_CONFIG.REWARD_THRESHOLD * 0.9),
                rewardUnlocked: false,
              })} />
              <Btn label="Add 1 treat" onClick={() => apply({
                totalTreatsGiven: state.totalTreatsGiven + 1,
                lastFeedDate: today,
              })} />
              <Btn label="Show reward modal" onClick={onShowReward} color="yellow" />
            </Section>

            {/* ── Streak / missed day ── */}
            <Section title="Streak / missed day">
              <Btn label="Simulate missed day (sad eyes)" onClick={() => apply({
                lastFeedDate: twoDaysAgo,
                currentStreak: 0,
              })} color="red" />
              <Btn label="Set lastFeed = yesterday (streak continues)" onClick={() => apply({
                lastFeedDate: yesterday,
                currentStreak: state.currentStreak || 1,
              })} />
              <Btn label="7-day streak (🔥)" onClick={() => apply({
                currentStreak: 7,
                totalDaysPlayed: 7,
                lastFeedDate: yesterday,
              })} color="orange" />
              <Btn label="Reset today's feed (re-feed today)" onClick={() => {
                const newHistory = { ...state.feedingHistory };
                delete newHistory[today];
                apply({ feedingHistory: newHistory, lastFeedDate: yesterday });
              }} />
            </Section>

            {/* ── Outfits ── */}
            <Section title="Outfits">
              <Btn label="Unlock party hat 🎉" onClick={() => apply({
                unlockedOutfits: ["party"],
                totalDaysPlayed: 7,
              })} color="pink" />
              <Btn label="Remove party hat" onClick={() => apply({ unlockedOutfits: [] })} />
            </Section>

            {/* ── Intro ── */}
            <Section title="Intro / onboarding">
              <Btn label="Re-show intro sequence" onClick={() => {
                apply({ hasSeenWelcome: false }).then(onShowIntro);
              }} color="blue" />
            </Section>

            {/* ── Time override ── */}
            <Section title="Time period (mood)">
              <div className="flex flex-wrap gap-1">
                {(["dawn","morning","afternoon","evening","night"] as TimePeriod[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => onTimeOverride(timeOverride === t ? null : t)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                      timeOverride === t
                        ? "bg-blue-500 border-blue-400 text-white"
                        : "bg-white/10 border-white/20 text-white/70"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {timeOverride && (
                <p className="text-blue-300 text-[10px] mt-1">override: {timeOverride} — reload to clear, or tap again</p>
              )}
            </Section>

            {/* ── Season override ── */}
            <Section title="Season (background)">
              <div className="flex flex-wrap gap-1">
                {(["spring","summer","autumn","winter"] as Season[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => onSeasonOverride(seasonOverride === s ? null : s)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                      seasonOverride === s
                        ? "bg-green-500 border-green-400 text-white"
                        : "bg-white/10 border-white/20 text-white/70"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Section>

            {/* ── Reset ── */}
            <Section title="Nuclear options">
              <Btn label="⚠️ Reset ALL game state" onClick={async () => {
                if (!confirm("Reset everything?")) return;
                const fresh = getInitialState();
                await saveGameState(fresh);
                onStateChange(fresh);
              }} color="red" />
            </Section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <p className="text-white/50 text-[9px] uppercase tracking-widest mb-1">{title}</p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Btn({ label, onClick, color = "default" }: {
  label: string; onClick: () => void; color?: string;
}) {
  const colors: Record<string, string> = {
    default: "bg-white/10 hover:bg-white/20 text-white",
    yellow:  "bg-yellow-500/30 hover:bg-yellow-500/50 text-yellow-200",
    red:     "bg-red-500/30 hover:bg-red-500/50 text-red-200",
    orange:  "bg-orange-500/30 hover:bg-orange-500/50 text-orange-200",
    pink:    "bg-pink-500/30 hover:bg-pink-500/50 text-pink-200",
    blue:    "bg-blue-500/30 hover:bg-blue-500/50 text-blue-200",
  };
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-2 py-1 rounded text-[11px] font-medium transition-colors ${colors[color]}`}
    >
      {label}
    </button>
  );
}
