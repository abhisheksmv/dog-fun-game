import { TreatType, TimePeriod } from "@/types/game";

function pick(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const TREAT_REACTIONS: Record<TreatType, string[]> = {
  bone: [
    "BONE!! you know me so well!! 🦴",
    "*crunch crunch* best day ever, no contest",
    "bones are great but YOU are greater 🐾",
    "my jaw is going brrr with pure joy 🦴",
    "i was JUST thinking about bones and then THIS happened",
  ],
  meat: [
    "oh wow oh wow oh WOW 🍖",
    "you absolute angel, thank you!!",
    "*happy wiggle* meaty dreams tonight!",
    "am i a fancy restaurant dog now?! 🍖",
    "saving this... just kidding eating it RIGHT NOW",
  ],
  fish: [
    "ooh fishy!! extra fancy!! 🐟",
    "*does little happy spin* you're actually amazing",
    "gourmet!! absolutely gourmet!! 🐟",
    "fish + you = the best combo in existence",
    "*fishy breath incoming* worth it 🐟",
  ],
  cookie: [
    "COOKIE!! i've been SO good today i promise!! 🍪",
    "this cookie tastes exactly like love",
    "*melts into happy puddle* thank youuuu 🍪",
    "sweet treat from my sweetest human 🍪",
    "you bake these with love, i can tell. (you didn't bake it. still feels that way) 🍪",
  ],
};

export const IDLE_MESSAGES = [
  // Classic sweet ones
  "she's back!! my favorite human!! 🐾",
  "waiting for you was SO hard but SO worth it 💛",
  "i was practicing my cute face all day for this",
  "did you know your smile makes my tail go brrr?",
  "just a dog, absolutely in love with my human 🐾",
  "every moment without you is just loading screen",
  "i saved all my best tail wags for you 💛",
  // Deeper sweet ones
  "you know i love you so much right? 💛",
  "sometimes i just sit here and think about you 🐾",
  "the best part of existing is getting to be your dog",
  "can i tell you a secret? you're my absolute favorite",
  "every treat tastes better because you gave it",
  "do you know how happy you make me? SO happy",
  "i think about you every single second. no exaggeration.",
  "no pressure but you're my whole entire world 💛",
  "i dream about you every night 🐾",
  "current status: thinking about you 💭",
  "you make the whole world feel soft and warm",
  "i don't know what i did to deserve you but i'm not complaining",
  "you're the reason i bounce when i walk 🐾",
  // Funny-sweet ones
  "occupation: professional waiting-for-you 🐾",
  "today's forecast: 100% chance of tail wags",
  "breaking news: she's the best human ever 📰",
  "i measured the time since you left. it was too long 🥺",
  "i made a list of my favorite things: 1) you 2) treats 3) you again",
  "fun fact: my tail wags 3x faster when you're around. science.",
  "*vibrating with happiness* this is my normal now",
  "i wrote you a poem: woof woof woof. (it means: i love you)",
  "i have approximately one (1) emotion and it is love for you",
  "reminder: you are wonderful. from: your dog 🐾",
];

export const MISS_RETURN_MESSAGES = [
  "YOU'RE BACK!! i kept your spot warm!! 🐾💛",
  "i missed you i missed you i missed you!!",
  "every time you come back is the best moment ever 🌟",
  "no sad faces allowed today!! only happy wags!!",
  "i was a little dramatic about missing you. okay a lot dramatic. still.",
  "you're here!! that's literally all i needed 💛",
  "i had the whole speech planned and now i forgot it because you're HERE",
];

export const TIME_GREETINGS: Record<TimePeriod, string[]> = {
  dawn: [
    "*yaaaawn* you woke up early for me?? 💛",
    "5am?? you love me SO much 🌅",
    "shhh still dreaming about you... wait i'm awake!!",
    "early morning = extra quiet tail wags just for you 🌅",
  ],
  morning: [
    "good morning!! did you dream about me? 🌅",
    "MORNING!! best time of day!! (because you're here)",
    "morning zoomies!! race you to breakfast!!",
    "you look amazing this morning. but also every morning.",
  ],
  afternoon: [
    "afternoon snack time!! which means treats for me, right? 🌞",
    "the best part of every afternoon: this exact moment 🐾",
    "post-lunch treat?? mwah chef's kiss 🌞",
    "i've been waiting all afternoon and it was 100% worth it",
  ],
  evening: [
    "FINALLY!! i've been zooming in circles waiting 🌙",
    "evening treats?? evening YOU?? yes ALL of it!!",
    "day = made 🌙",
    "you look like evening light. soft and golden and perfect 🌙",
  ],
  night: [
    "*yawns* you're here... so happy... zzzz 🌙",
    "even sleepy, seeing you makes my tail wag 💤",
    "shhh i'm dreaming about you 💤",
    "night visit?? i am the luckiest dog alive 🌙",
  ],
};

export const PET_MESSAGES = [
  "right there... yes THERE... perfect 😌",
  "my whole brain just went offline from happiness",
  "*ear flap* i am fully operated by pets now",
  "that's my spot!! how did you always know?? 💛",
  "10/10 would be petted again immediately",
  "ah yes. the good place. 😌",
  "i have melted. there is only happy now.",
  "you have magic hands. this is a fact. 🐾",
];

export const BELLY_MESSAGES = [
  "THIS IS THE BEST MOMENT OF MY ENTIRE LIFE",
  "*kicks leg uncontrollably* sorry no control over this",
  "belly rub unlocked: infinite joy 🐾",
  "i am now a puddle of happiness 💛",
  "my leg is just doing that on its own. i can't explain it.",
  "science confirms: this is perfect",
];

export const PLAY_MESSAGES = [
  "i caught it!! did you see?? DID YOU SEE?? 🎾",
  "BALL BALL BALL BALL!! 🎾",
  "throw it again!! please please pleaseplease!! 🎾",
  "fetch mode activated. brain offline. 🎾",
  "i am BUILT for this. this is my calling.",
];

export const DANCE_MESSAGES = [
  "💃 i have been training for this moment",
  "watch my moves!! i've been practicing!! 💃",
  "this is my signature dance. i made it up. 💫",
  "*spins uncontrollably* WHEEEEE 💃",
  "rhythm? i have INFINITE rhythm 💃",
];

export const NAP_MESSAGES = [
  "okay okay... just a little nap... zzzz 💤",
  "shhh dreaming about treats... and you... 💤",
  "five more minutes... actually forever... 💤",
  "*snores softly in golden* 💤",
];

export const REWARD_MESSAGES = [
  "you showed up for me every single day 💛 there's a surprise waiting!!",
  "WE DID IT!! check your gift!! 🎁✨",
  "all those treats led to this magical moment!! 🐾🎁",
];

export const NO_TREATS_LEFT = [
  "all fed for today!! come back tomorrow? 🌙",
  "tummy is full and heart is even fuller 🐾 see you tomorrow!!",
  "today's treats are all gone! dreaming of tomorrow 💤",
  "belly full, heart full, happiest dog alive 🐾",
];

export function getTreatMessage(treatType: TreatType): string {
  return pick(TREAT_REACTIONS[treatType]);
}
export function getIdleMessage(): string { return pick(IDLE_MESSAGES); }
export function getMissReturnMessage(): string { return pick(MISS_RETURN_MESSAGES); }
export function getTimeGreeting(period: TimePeriod): string { return pick(TIME_GREETINGS[period]); }
export function getPetMessage(): string { return pick(PET_MESSAGES); }
export function getBellyMessage(): string { return pick(BELLY_MESSAGES); }
export function getPlayMessage(): string { return pick(PLAY_MESSAGES); }
export function getDanceMessage(): string { return pick(DANCE_MESSAGES); }
export function getNapMessage(): string { return pick(NAP_MESSAGES); }
export function getRewardMessage(): string { return pick(REWARD_MESSAGES); }
export function getNoTreatsMessage(): string { return pick(NO_TREATS_LEFT); }
