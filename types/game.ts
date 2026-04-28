export type TreatType = "bone" | "meat" | "fish" | "cookie";

export type DogMood =
  | "idle"
  | "happy"
  | "eating"
  | "sleepy"
  | "sad"
  | "excited"
  | "heart"
  | "belly"
  | "napping"
  | "dancing"
  | "fetching";

export type Season = "spring" | "summer" | "autumn" | "winter";
export type TimePeriod = "dawn" | "morning" | "afternoon" | "evening" | "night";

export interface TreatEntry {
  dogId: string;
  treatType: TreatType;
  timestamp: number;
}

export interface DayRecord {
  date: string;
  treatsGiven: number;
  treats: TreatEntry[];
}

export type DogAccessory = "none" | "heart-collar" | "bow-tie" | "sunglasses" | "crown";

export interface GameState {
  totalTreatsGiven: number;
  currentStreak: number;
  lastFeedDate: string | null;
  rewardUnlocked: boolean;
  rewardUnlockedDate: string | null;
  feedingHistory: Record<string, DayRecord>;
  unlockedOutfits: string[];
  totalDaysPlayed: number;
  hasSeenWelcome: boolean;
  hasSeenHalfwayLetter?: boolean;
}

export const BONDHU = {
  id: "bondhu",
  name: "Bondhu",
  bodyColor: "#D4A553",
  accentColor: "#A0722A",
  noseColor: "#2D1B0E",
  favoritetreat: "bone" as TreatType,
};
