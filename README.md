# A Little World For My Best Friend 🎀

An aesthetic, dreamy, interactive birthday surprise website built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## How to Customize Everything in One Place

Open **`src/data/memoriesData.js`** — every single heading, photo, video, date, heartfelt envelope message, flip-card reason, happiness-jar note, countdown date, and final letter is organized there.

### 1. Replace Sample Photos
Drop your own photos into `public/photos/` (e.g. `memory-1.jpg` ... `memory-6.jpg`, or add more items!) and update the `PHOTO_MEMORIES` and `TIMELINE_EVENTS` arrays in `src/data/memoriesData.js`.

### 2. Replace Sample Video Reels
Drop your vertical 9:16 `.mp4` videos into `public/videos/` (`memory-1.mp4` ... `memory-4.mp4`) and update `REEL_VIDEOS` in `src/data/memoriesData.js`.

### 3. Replace Background Music
Drop your favourite `.mp3` or `.wav` song into `public/audio/` and update `MUSIC_CONFIG.src` in `src/data/memoriesData.js`.

## Persistent Database & Owner Admin (`#admin`)

- **Local Development / Preview**: Replies, likes, reactions, and milestones save permanently to `database/db.json` via the built-in `/api/activity` endpoint (plus IndexedDB & `localStorage`), so nothing is lost on page refresh.
- **Online / Cross-Device Sync on Vercel (Supabase)**:
  1. Create a free project at [supabase.com](https://supabase.com).
  2. Run the SQL in `supabase-schema.sql` inside your Supabase SQL Editor (creates the append-only `birthday_events` table with no `DELETE` policy).
  3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables (or paste them into `DATABASE_CONFIG` in `src/data/memoriesData.js`) and redeploy.
- **Open Owner Dashboard**: Visit `#admin` (or press `Ctrl + Shift + A`) with your passcode (`ADMIN_CONFIG.passcode` in `src/data/memoriesData.js`).

## Running Locally

```bash
npm install
npm run dev
```

To create a production build for hosting (Vercel, Netlify, Cloudflare Pages, etc.):

```bash
npm run build
```
