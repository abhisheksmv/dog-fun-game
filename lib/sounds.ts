// Procedural sound effects via Web Audio API — no external dependency needed.
// AudioContext is lazy-created on first user interaction (browser policy).

let _ctx: AudioContext | null = null;
const MUTE_KEY = "bondhu_muted";

export function isMuted(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(MUTE_KEY) === "true";
}

export function toggleMute(): boolean {
  const next = !isMuted();
  if (typeof window !== "undefined") localStorage.setItem(MUTE_KEY, String(next));
  return next;
}

function getCtx(): AudioContext | null {
  if (isMuted() || typeof window === "undefined") return null;
  try {
    if (!_ctx) {
      _ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    if (_ctx.state === "suspended") _ctx.resume();
    return _ctx;
  } catch {
    return null;
  }
}

function tone(
  freq: number,
  offsetSec: number,
  dur: number,
  type: OscillatorType = "sine",
  vol = 0.22
) {
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime + offsetSec;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

// Ascending happy munch — 4 quick notes
export function playEat() {
  tone(523,  0,    0.09, "sine", 0.2);
  tone(659,  0.10, 0.09, "sine", 0.22);
  tone(784,  0.20, 0.12, "sine", 0.24);
  tone(1047, 0.28, 0.10, "sine", 0.18);
}

// Gentle bell
export function playPet() {
  tone(880,  0,    0.28, "sine", 0.18);
  tone(1109, 0.06, 0.22, "sine", 0.12);
}

// Silly happy wobble
export function playBellyRub() {
  tone(440, 0,    0.08, "sine", 0.15);
  tone(523, 0.10, 0.08, "sine", 0.20);
  tone(440, 0.20, 0.08, "sine", 0.15);
  tone(659, 0.30, 0.14, "sine", 0.22);
}

// Satisfying two-note ding for progress increase
export function playProgress() {
  tone(1047, 0,    0.14, "sine", 0.20);
  tone(1319, 0.13, 0.22, "sine", 0.18);
}

// Mini fanfare for reward unlock
export function playReward() {
  tone(523,  0,    0.12, "sine", 0.25);
  tone(659,  0.14, 0.12, "sine", 0.25);
  tone(784,  0.28, 0.12, "sine", 0.25);
  tone(1047, 0.42, 0.38, "sine", 0.28);
}

// Soft descending lullaby
export function playNap() {
  tone(440, 0,    0.24, "sine", 0.13);
  tone(330, 0.30, 0.24, "sine", 0.10);
  tone(220, 0.58, 0.35, "sine", 0.08);
}

// Upbeat quick jingle
export function playDance() {
  [523, 659, 784, 659, 784, 1047].forEach((f, i) => {
    tone(f, i * 0.09, 0.09, "sine", 0.18);
  });
}

// Rising whoosh
export function playFetch() {
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(180, t);
  osc.frequency.exponentialRampToValueAtTime(900, t + 0.3);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.2, t + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.4);
}

// Two-note lift when treat is picked up to drag
export function playPickup() {
  tone(660, 0,    0.07, "sine", 0.15);
  tone(880, 0.08, 0.07, "sine", 0.18);
}

// Soft descending sadness
export function playSad() {
  tone(330, 0,    0.26, "sine", 0.12);
  tone(262, 0.30, 0.32, "sine", 0.10);
}

// Tiny soft click for UI buttons
export function playClick() {
  tone(1100, 0, 0.05, "sine", 0.13);
}
