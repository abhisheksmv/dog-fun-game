import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import { GameState, TreatType, DayRecord, Season, TimePeriod } from "@/types/game";
import { format, subDays } from "date-fns";

export const GAME_CONFIG = {
  DAILY_TREAT_LIMIT: parseInt(process.env.NEXT_PUBLIC_DAILY_TREAT_LIMIT ?? "3"),
  REWARD_THRESHOLD: parseInt(process.env.NEXT_PUBLIC_REWARD_THRESHOLD ?? "21"),
  OUTFIT_UNLOCK_DAYS: 7,
};

export function getInitialState(): GameState {
  return {
    totalTreatsGiven: 0,
    currentStreak: 0,
    lastFeedDate: null,
    rewardUnlocked: false,
    rewardUnlockedDate: null,
    feedingHistory: {},
    unlockedOutfits: [],
    totalDaysPlayed: 0,
    hasSeenWelcome: false,
    hasSeenHalfwayLetter: false,
  };
}

export async function loadGameState(): Promise<GameState> {
  const ref = doc(db, "game", "state");
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data() as GameState;
  const initial = getInitialState();
  await setDoc(ref, initial);
  return initial;
}

export async function saveGameState(state: GameState): Promise<void> {
  const ref = doc(db, "game", "state");
  await setDoc(ref, state);
}

export async function feedDog(
  state: GameState,
  dogId: string,
  treatType: TreatType
): Promise<{ newState: GameState; success: boolean; isFirstFeedToday: boolean }> {
  const today = format(new Date(), "yyyy-MM-dd");
  const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");

  const todayRecord: DayRecord = state.feedingHistory[today] ?? {
    date: today,
    treatsGiven: 0,
    treats: [],
  };

  if (todayRecord.treatsGiven >= GAME_CONFIG.DAILY_TREAT_LIMIT) {
    return { newState: state, success: false, isFirstFeedToday: false };
  }

  const isFirstFeedToday = state.lastFeedDate !== today;

  const updatedRecord: DayRecord = {
    ...todayRecord,
    treatsGiven: todayRecord.treatsGiven + 1,
    treats: [...todayRecord.treats, { dogId, treatType, timestamp: Date.now() }],
  };

  let newStreak = state.currentStreak;
  let totalDaysPlayed = state.totalDaysPlayed;

  if (isFirstFeedToday) {
    if (state.lastFeedDate === yesterday || state.lastFeedDate === null) {
      newStreak = state.lastFeedDate === null ? 1 : state.currentStreak + 1;
    } else {
      newStreak = 1;
    }
    totalDaysPlayed = totalDaysPlayed + 1;
  }

  const newTotal = state.totalTreatsGiven + 1;
  const rewardUnlocked = newTotal >= GAME_CONFIG.REWARD_THRESHOLD;

  const unlockedOutfits = [...state.unlockedOutfits];
  if (totalDaysPlayed >= GAME_CONFIG.OUTFIT_UNLOCK_DAYS && !unlockedOutfits.includes("party")) {
    unlockedOutfits.push("party");
  }

  const newState: GameState = {
    ...state,
    totalTreatsGiven: newTotal,
    currentStreak: newStreak,
    lastFeedDate: today,
    rewardUnlocked,
    rewardUnlockedDate:
      rewardUnlocked && !state.rewardUnlocked ? today : state.rewardUnlockedDate,
    feedingHistory: { ...state.feedingHistory, [today]: updatedRecord },
    unlockedOutfits,
    totalDaysPlayed,
  };

  await saveGameState(newState);
  return { newState, success: true, isFirstFeedToday };
}

export async function markWelcomeSeen(state: GameState): Promise<GameState> {
  const newState = { ...state, hasSeenWelcome: true };
  await saveGameState(newState);
  return newState;
}

export async function markHalfwayLetterSeen(state: GameState): Promise<GameState> {
  const newState = { ...state, hasSeenHalfwayLetter: true };
  await saveGameState(newState);
  return newState;
}

export function getTodayTreats(state: GameState): number {
  const today = format(new Date(), "yyyy-MM-dd");
  return state.feedingHistory[today]?.treatsGiven ?? 0;
}

export function getRemaining(state: GameState): number {
  return GAME_CONFIG.DAILY_TREAT_LIMIT - getTodayTreats(state);
}

export function isFedToday(state: GameState): boolean {
  return state.lastFeedDate === format(new Date(), "yyyy-MM-dd");
}

export function wasMissedYesterday(state: GameState): boolean {
  if (!state.lastFeedDate) return false;
  const today = format(new Date(), "yyyy-MM-dd");
  const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");
  return state.lastFeedDate !== today && state.lastFeedDate !== yesterday;
}

export function getCurrentSeason(): Season {
  const m = new Date().getMonth() + 1;
  if (m >= 3 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}

export function getTimePeriod(): TimePeriod {
  const h = new Date().getHours();
  if (h >= 5 && h < 8) return "dawn";
  if (h >= 8 && h < 13) return "morning";
  if (h >= 13 && h < 18) return "afternoon";
  if (h >= 18 && h < 22) return "evening";
  return "night";
}

export function getDefaultMoodForTime(timePeriod: TimePeriod): "sleepy" | "idle" | "excited" {
  if (timePeriod === "night" || timePeriod === "dawn") return "sleepy";
  if (timePeriod === "evening") return "excited";
  return "idle";
}
