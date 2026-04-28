# 🐾 Bondhu's Happy Place

A cute dog-feeding web app for your girlfriend — feed Bondhu, Momo, and Golu daily to unlock a surprise gift!

---

## Features

- **3 dogs** — Bondhu (golden), Momo (fluffy white), Golu (chubby orange)
- **3 treats/day** — bone, meat, fish, cookie — each with its own animation
- **Reward system** — 21 total treats (7 days) = surprise gift unlocked 🎁
- **Dog moods** — sleepy at dawn/night, playful in the evening, idle during the day
- **Streak tracking** — daily streak + sad puppy eyes if she misses a day (no guilt, just love)
- **Hidden interactions** — tap head to pet, hold for belly rub
- **Seasonal backgrounds** — spring petals, summer sun, autumn leaves, winter snow
- **Day 7 outfit** — Bondhu gets a party hat after 7 feeding days
- **Admin dashboard** at `/admin` — PIN-protected, shows your tracking stats

---

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → give it any name (e.g. `bondhu-game`)
3. Disable Google Analytics (not needed) → **Create project**
4. In the left sidebar → **Firestore Database** → **Create database**
   - Choose **Start in production mode** → pick any region → **Enable**
5. In the left sidebar → **Project Overview** → click the **Web** icon (`</>`)
   - Register the app with any nickname
   - Copy the `firebaseConfig` object values

### 3. Set Firestore security rules

In **Firestore → Rules**, paste this (allows read/write without auth):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /game/state {
      allow read, write: if true;
    }
  }
}
```

Click **Publish**.

### 4. Create your `.env.local`

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in all the Firebase values from step 2. Also set:

```
NEXT_PUBLIC_ADMIN_PIN=yourSecretPin
NEXT_PUBLIC_DAILY_TREAT_LIMIT=3
NEXT_PUBLIC_REWARD_THRESHOLD=21
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the dogs are live!

Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel dashboard

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo
3. In **Environment Variables**, add all the `NEXT_PUBLIC_*` keys from `.env.local`
4. Click **Deploy**

That's it — share the URL with her! 💛

---

## How the reward works

| Setting | Default | Where to change |
|---|---|---|
| Treats per day | 3 | `NEXT_PUBLIC_DAILY_TREAT_LIMIT` in `.env.local` |
| Total treats for reward | 21 | `NEXT_PUBLIC_REWARD_THRESHOLD` in `.env.local` |
| Admin PIN | `bondhu` | `NEXT_PUBLIC_ADMIN_PIN` in `.env.local` |

When she hits the threshold, a gift modal appears with a "tap to reveal" button that shows **a beautiful kurta 👘**.

---

## Customize the gift message

Open [components/RewardModal.tsx](components/RewardModal.tsx) and edit the revealed gift section (around line 68) to change what the modal shows.

---

## Dog moods by time

| Time | Mood |
|---|---|
| 5 am – 8 am | sleepy (dawn) |
| 8 am – 1 pm | idle (morning) |
| 1 pm – 6 pm | idle (afternoon) |
| 6 pm – 10 pm | excited (evening) |
| 10 pm – 5 am | sleepy (night) |

---

## Hidden interactions

Tell her (or let her discover them!):

- **Tap a dog's head** → gets petted, heart eyes, sweet message
- **Hold on a dog** (long press ~0.5s) → belly rub, dazed happy animation
- **Tap a dog without a treat selected** → dog says hello with a random message

---

## Stack

- **Next.js 14** (App Router)
- **Firebase Firestore** (free Spark plan is plenty for one user)
- **Framer Motion** (animations)
- **Tailwind CSS** (styling)
- **TypeScript**
