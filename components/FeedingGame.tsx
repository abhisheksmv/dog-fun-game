"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DogSVG from "./DogSVG";
import SpeechBubble from "./SpeechBubble";
import TreatTray from "./TreatTray";
import ProgressBar from "./ProgressBar";
import StreakBanner from "./StreakBanner";
import SeasonalBackground from "./SeasonalBackground";
import RewardModal from "./RewardModal";
import LoveLetterModal from "./LoveLetterModal";
import InteractionButtons from "./InteractionButtons";
import IntroSequence from "./IntroSequence";
import DebugPanel from "./DebugPanel";
import {
  loadGameState,
  feedDog,
  markWelcomeSeen,
  markHalfwayLetterSeen,
  getRemaining,
  isFedToday,
  wasMissedYesterday,
  getCurrentSeason,
  getTimePeriod,
  getDefaultMoodForTime,
  GAME_CONFIG,
} from "@/lib/gameState";
import {
  getTreatMessage,
  getIdleMessage,
  getMissReturnMessage,
  getTimeGreeting,
  getPetMessage,
  getBellyMessage,
  getPlayMessage,
  getDanceMessage,
  getNapMessage,
  getNoTreatsMessage,
} from "@/lib/messages";
import {
  playEat,
  playPet,
  playBellyRub,
  playProgress,
  playReward,
  playNap,
  playDance,
  playFetch,
  playPickup,
  playSad,
  playClick,
  playBark,
  playExcitedBark,
  playWhimper,
  isMuted,
  toggleMute,
} from "@/lib/sounds";
import {
  GameState,
  TreatType,
  DogMood,
  DogAccessory,
  BONDHU,
  TimePeriod,
  Season,
} from "@/types/game";

interface FloatingEmoji {
  id: number;
  emoji: string;
}
type FetchPhase = "idle" | "going" | "returning";

export default function FeedingGame() {
  const [state, setState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedTreat, setSelectedTreat] = useState<TreatType | null>(null);
  const [mood, setMood] = useState<DogMood>("idle");
  const [message, setMessage] = useState("");
  const [msgVisible, setMsgVisible] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([]);
  const [showReward, setShowReward] = useState(false);
  const [isNewUnlock, setIsNewUnlock] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [showLoveLetter, setShowLoveLetter] = useState(false);
  const [fetchPhase, setFetchPhase] = useState<FetchPhase>("idle");
  const [dragOverDog, setDragOverDog] = useState(false);
  const [muted, setMuted] = useState(false);

  const [timeOverride, setTimeOverride] = useState<TimePeriod | null>(null);
  const [seasonOverride, setSeasonOverride] = useState<Season | null>(null);

  const dogRef = useRef<HTMLDivElement>(null);
  const moodTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const season = seasonOverride ?? getCurrentSeason();
  const timePeriod = timeOverride ?? getTimePeriod();
  const defaultMood = getDefaultMoodForTime(timePeriod);

  // Read initial mute state from localStorage
  useEffect(() => {
    setMuted(isMuted());
  }, []);

  // Detect ?debug=1 in URL
  const isDebug =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("debug") === "1";

  // ─── Load ────────────────────────────────────────────────────────────────
  useEffect(() => {
    loadGameState()
      .then((gs) => {
        setState(gs);
        setLoading(false);

        if (!gs.hasSeenWelcome) {
          setShowIntro(true);
          setMood("excited");
          return;
        }

        const missed = wasMissedYesterday(gs);
        setMood(missed ? "sad" : defaultMood);
        if (missed) {
          playSad();
          setTimeout(() => playWhimper(), 500);
        }

        showSpeech(
          missed ? getMissReturnMessage() : getTimeGreeting(timePeriod),
          5000,
        );
        if (gs.rewardUnlocked) setTimeout(() => setShowReward(true), 800);

        // Show love letter if crossed halfway but letter was never dismissed
        const halfway = Math.ceil(GAME_CONFIG.REWARD_THRESHOLD / 2);
        if (
          gs.totalTreatsGiven >= halfway &&
          !gs.hasSeenHalfwayLetter &&
          !gs.rewardUnlocked
        ) {
          setTimeout(() => setShowLoveLetter(true), 1200);
        }

        // Accessory announcement on new day (day 2+)
        if (!missed) {
          const dayNum = isFedToday(gs)
            ? gs.totalDaysPlayed
            : gs.totalDaysPlayed + 1;
          const ACCESSORY_MSGS: Record<number, string> = {
            2: "i got a heart collar for you!! 💗 do you like it?",
            3: "look!! bow tie!! do i look fancy? 🎀",
            4: "i got sunglasses!! *strikes a pose* 😎",
            5: "i found a crown!! i'm basically royalty now 👑",
          };
          const msg = ACCESSORY_MSGS[Math.min(dayNum, 5)];
          if (msg && dayNum >= 2) setTimeout(() => showSpeech(msg, 4500), 5000);
        }
      })
      .catch(() =>
        setError("couldn't connect — check Firebase setup in .env.local"),
      );
  }, []);

  // ─── Idle message cycle ──────────────────────────────────────────────────
  useEffect(() => {
    if (!state || showIntro) return;
    const id = setInterval(() => {
      if (!msgVisible && !selectedTreat && fetchPhase === "idle") {
        showSpeech(getIdleMessage(), 4500);
      }
    }, 13000);
    return () => clearInterval(id);
  }, [state, msgVisible, selectedTreat, fetchPhase, showIntro]);

  // ─── Helpers ─────────────────────────────────────────────────────────────
  function showSpeech(msg: string, duration = 3500) {
    setMessage(msg);
    setMsgVisible(true);
    setTimeout(() => setMsgVisible(false), duration);
  }

  function setMoodTemp(m: DogMood, duration = 2200) {
    if (moodTimeoutRef.current) clearTimeout(moodTimeoutRef.current);
    setMood(m);
    moodTimeoutRef.current = setTimeout(() => setMood(defaultMood), duration);
  }

  function spawnEmoji(emoji: string) {
    const id = Date.now() + Math.random();
    setFloatingEmojis((p) => [...p, { id, emoji }]);
    setTimeout(
      () => setFloatingEmojis((p) => p.filter((e) => e.id !== id)),
      2000,
    );
  }

  // ─── Drag / drop detection ────────────────────────────────────────────────
  function isPointOverDog(point: { x: number; y: number }): boolean {
    if (!dogRef.current) return false;
    const r = dogRef.current.getBoundingClientRect();
    return (
      point.x >= r.left &&
      point.x <= r.right &&
      point.y >= r.top &&
      point.y <= r.bottom
    );
  }

  function handleDragStart(treatType: TreatType) {
    playPickup();
    // Pre-select for tap flow too
    setSelectedTreat(treatType);
  }

  function handleDragMove(point: { x: number; y: number } | null) {
    setDragOverDog(point ? isPointOverDog(point) : false);
  }

  function handleDrop(treatType: TreatType, point: { x: number; y: number }) {
    setDragOverDog(false);
    if (isPointOverDog(point)) {
      handleFeedWithTreat(treatType);
    }
  }

  // ─── Core feed action ─────────────────────────────────────────────────────
  async function handleFeedWithTreat(treat: TreatType) {
    if (!state) return;
    const prevTotal = state.totalTreatsGiven;

    setSelectedTreat(null);
    const { newState, success } = await feedDog(state, BONDHU.id, treat);
    if (!success) {
      showSpeech(getNoTreatsMessage(), 3000);
      return;
    }
    setState(newState);

    playEat();
    setMoodTemp("eating", 1100);
    setTimeout(() => {
      setMoodTemp("happy", 1800);
      playBark();
    }, 1100);
    showSpeech(getTreatMessage(treat), 3200);

    const treatEmoji = { bone: "🦴", meat: "🍖", fish: "🐟", cookie: "🍪" }[
      treat
    ];
    spawnEmoji(treatEmoji);
    setTimeout(() => spawnEmoji("💛"), 450);

    // Progress sound when total increases
    if (newState.totalTreatsGiven > prevTotal) {
      setTimeout(() => playProgress(), 600);
    }

    // Halfway love letter
    const halfway = Math.ceil(GAME_CONFIG.REWARD_THRESHOLD / 2);
    if (
      newState.totalTreatsGiven >= halfway &&
      prevTotal < halfway &&
      !state.hasSeenHalfwayLetter
    ) {
      markHalfwayLetterSeen(newState).then((ns) => setState(ns));
      setTimeout(() => setShowLoveLetter(true), 1400);
    }

    if (newState.rewardUnlocked && !state.rewardUnlocked) {
      setIsNewUnlock(true);
      setTimeout(() => {
        playReward();
        setShowReward(true);
      }, 1200);
    }
    if (
      newState.unlockedOutfits.includes("party") &&
      !state.unlockedOutfits.includes("party")
    ) {
      setTimeout(
        () => showSpeech("i got a new hat!! 🎉 look at me!!", 4000),
        2200,
      );
    }
  }

  // ─── Tap on dog directly ──────────────────────────────────────────────────
  function handleDogTap() {
    if (selectedTreat) {
      handleFeedWithTreat(selectedTreat);
    } else {
      handlePet();
    }
  }

  // ─── Interactions ─────────────────────────────────────────────────────────
  function handlePet() {
    playPet();
    setTimeout(() => playBark(), 220);
    setMoodTemp("heart", 2000);
    showSpeech(getPetMessage(), 3000);
    spawnEmoji("💛");
  }

  function handleBellyRub() {
    playBellyRub();
    setMoodTemp("belly", 2500);
    showSpeech(getBellyMessage(), 3500);
    spawnEmoji("✨");
    setTimeout(() => spawnEmoji("💛"), 380);
  }

  async function handlePlay() {
    if (fetchPhase !== "idle") return;
    playFetch();
    showSpeech("BALL BALL BALL!! 🎾", 2200);
    setMood("fetching");
    spawnEmoji("🎾");

    setFetchPhase("going");
    await sleep(680);
    setFetchPhase("returning");
    await sleep(680);
    setFetchPhase("idle");

    setMood("happy");
    showSpeech(getPlayMessage(), 3000);
    setTimeout(() => setMood(defaultMood), 2500);
  }

  function handleNap() {
    playNap();
    setMood("napping");
    showSpeech(getNapMessage(), 3500);
    setTimeout(() => {
      setMood(defaultMood);
      playBark();
      showSpeech("okay okay i'm up!! 🐾", 2500);
    }, 4200);
  }

  function handleDance() {
    playDance();
    setTimeout(() => playExcitedBark(), 380);
    setMoodTemp("dancing", 2800);
    showSpeech(getDanceMessage(), 3200);
    spawnEmoji("💃");
    setTimeout(() => spawnEmoji("✨"), 300);
  }

  function handleSelectTreat(t: TreatType) {
    if (state && getRemaining(state) <= 0) return;
    playClick();
    setSelectedTreat((prev) => (prev === t ? null : t));
  }

  function handleIntroComplete() {
    setShowIntro(false);
    if (state) markWelcomeSeen(state).then((ns) => setState(ns));
    setMood(defaultMood);
    showSpeech("tap a treat below, then tap me to feed!! 🐾", 4500);
  }

  function handleToggleMute() {
    const next = toggleMute();
    setMuted(next);
  }

  // ─── Render ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#FFF8F0] gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          className="text-4xl"
        >
          🐾
        </motion.div>
        <p className="text-sm font-bold text-[#B08060]">loading Bondhu...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#FFF8F0] gap-4 p-8 text-center">
        <div className="text-5xl">😿</div>
        <p className="font-bold text-[#8B5E3C] text-lg">oops!</p>
        <p className="text-sm text-[#A08060]">{error}</p>
      </div>
    );
  }

  if (!state) return null;

  const remaining = getRemaining(state);
  const fedToday = isFedToday(state);
  const hasParty = state.unlockedOutfits.includes("party");

  const currentDay = fedToday
    ? state.totalDaysPlayed
    : state.totalDaysPlayed + 1;
  const accessory: DogAccessory =
    currentDay >= 5
      ? "crown"
      : currentDay === 4
        ? "sunglasses"
        : currentDay === 3
          ? "bow-tie"
          : currentDay === 2
            ? "heart-collar"
            : "none";

  const fetchX =
    fetchPhase === "going"
      ? "150%"
      : fetchPhase === "returning"
        ? "-40%"
        : "0%";
  const fetchOpacity = fetchPhase === "going" ? 0 : 1;

  return (
    <>
      <AnimatePresence>
        {showIntro && <IntroSequence onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <div className="relative h-[100dvh] w-full overflow-hidden flex flex-col">
        <SeasonalBackground season={season} time={timePeriod} />

        {/* Floating emojis */}
        <div className="fixed inset-0 pointer-events-none z-30">
          {floatingEmojis.map((fe) => (
            <motion.div
              key={fe.id}
              initial={{ opacity: 0, y: 0, scale: 0.7 }}
              animate={{ opacity: [0, 1, 1, 0], y: -90, scale: 1.2 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="absolute text-3xl"
              style={{ top: "28%", left: `${40 + Math.random() * 20}%` }}
            >
              {fe.emoji}
            </motion.div>
          ))}
        </div>

        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="relative z-10 pt-safe">
          <div className="flex items-center justify-between px-4 pt-3 pb-0">
            <div className="w-8" />
            {/* spacer */}
            <h1 className="text-sm font-extrabold text-[#5C3D1E] tracking-tight">
              🐾 Bondhu&apos;s Happy Place
            </h1>
            {/* Mute toggle */}
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleToggleMute}
              className="w-8 h-8 flex items-center justify-center text-xl rounded-full bg-white/60 border border-[#F0D8B8]"
              aria-label={muted ? "Unmute" : "Mute"}
            >
              {muted ? "🔇" : "🔊"}
            </motion.button>
          </div>
          <StreakBanner
            streak={state.currentStreak}
            totalDays={state.totalDaysPlayed}
            isFedToday={fedToday}
          />
          <ProgressBar total={state.totalTreatsGiven} />
        </div>

        {/* ── Dog Stage ─────────────────────────────────────────────── */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-end pb-3">
          {/* Speech bubble */}
          <div className="mb-2 min-h-[56px] flex items-end justify-center w-full px-6">
            <SpeechBubble message={message} visible={msgVisible} />
          </div>

          {/* Dog */}
          <div className="flex flex-col items-center">
            <motion.div
              ref={dogRef}
              animate={{
                x: fetchX,
                opacity: fetchOpacity,
                scale: dragOverDog ? 1.06 : 1,
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={
                dragOverDog
                  ? "rounded-full ring-4 ring-[#E8A84E] ring-offset-2"
                  : ""
              }
            >
              <DogSVG
                bodyColor={BONDHU.bodyColor}
                accentColor={BONDHU.accentColor}
                noseColor={BONDHU.noseColor}
                mood={mood}
                hasPartyOutfit={hasParty}
                accessory={accessory}
                isBeingFed={dragOverDog}
                size={214}
                onPet={handlePet}
                onBellyRub={handleBellyRub}
              />
            </motion.div>

            {/* Touch hint */}
            <motion.p
              animate={{ opacity: selectedTreat || dragOverDog ? 1 : 0.5 }}
              className="text-xs font-bold mt-1"
              style={{
                color: selectedTreat || dragOverDog ? "#E8906A" : "#C8A080",
              }}
            >
              {dragOverDog
                ? "drop it!! 🐾"
                : selectedTreat
                  ? "↑ tap Bondhu to feed! 🐾"
                  : "tap me 🐾 · hold for belly rub"}
            </motion.p>
          </div>
        </div>

        {/* ── Bottom panel ──────────────────────────────────────────── */}
        <div
          className="relative z-10 bg-white/85 backdrop-blur-md border-t border-[#F0DCC8] pt-2 pb-safe"
          onClick={selectedTreat ? handleDogTap : undefined}
        >
          <InteractionButtons
            onPlay={handlePlay}
            onPet={handlePet}
            onNap={handleNap}
            onDance={handleDance}
            disabled={mood === "napping"}
          />
          <div className="mx-5 my-2 h-px bg-[#F0DCC8]" />
          <TreatTray
            remaining={remaining}
            selected={selectedTreat}
            onSelect={handleSelectTreat}
            onDragStart={handleDragStart}
            onDragMove={handleDragMove}
            onDrop={handleDrop}
            disabled={remaining <= 0}
          />
        </div>

        <RewardModal
          visible={showReward}
          onClose={() => {
            setShowReward(false);
            setIsNewUnlock(false);
          }}
          isNewUnlock={isNewUnlock}
        />
        <LoveLetterModal
          visible={showLoveLetter}
          onClose={() => setShowLoveLetter(false)}
        />
      </div>

      {/* Debug panel — only visible at /?debug=1 */}
      {isDebug && state && (
        <DebugPanel
          state={state}
          onStateChange={(ns) => {
            setState(ns);
          }}
          timeOverride={timeOverride}
          seasonOverride={seasonOverride}
          onTimeOverride={setTimeOverride}
          onSeasonOverride={setSeasonOverride}
          onShowIntro={() => setShowIntro(true)}
          onShowReward={() => {
            setIsNewUnlock(false);
            setShowReward(true);
          }}
          onShowLoveLetter={() => setShowLoveLetter(true)}
        />
      )}
    </>
  );
}

function sleep(ms: number) {
  return new Promise<void>((res) => setTimeout(res, ms));
}
