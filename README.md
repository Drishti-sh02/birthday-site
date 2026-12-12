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

## Running Locally

```bash
npm install
npm run dev
```

To create a production build for hosting (Vercel, Netlify, Cloudflare Pages, etc.):

```bash
npm run build
```
