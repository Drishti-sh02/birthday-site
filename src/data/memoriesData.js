/**
 * ============================================================================
 * CENTRALIZED MEMORIES & CUSTOMIZATION FILE 🎀
 * ============================================================================
 * Edit ANY text, photo path, video path, audio file, date, or message here!
 *
 * HOW TO ADD YOUR OWN MEDIA:
 * 1. Photos: Drop your real photos into `public/photos/` and update `src` below
 *    (e.g. "/photos/our-cafe-pic.jpg").
 * 2. Videos: Drop your vertical 9:16 videos into `public/videos/` and update
 *    `src` below (e.g. "/videos/beach-reel.mp4").
 * 3. Music:  Drop your favorite song into `public/audio/` and update
 *    `MUSIC_CONFIG.src` below (e.g. "/audio/our-song.mp3").
 * ============================================================================
 */

export const SITE_CONFIG = {
  friendName: "My Chulbul",
  senderName: "Always your person ♡",
  // Set to your bestie's birthday in YYYY-MM-DD (or leave as today's date to show Birthday Celebration mode)
  birthdayDate: new Date().toISOString().split("T")[0],
  // Fixed milestone day count displayed across the site (and friendshipStartDate for reference)
  friendshipDays: 7035,
  friendshipStartDate: "2007-09-10",
  openingHeading: "To My Favourite Human, Happy Birthday! ♡",
  openingSubtitle:
    "Twenty years of you being my favourite human—I saved our giggles, memories & a whole lot of love right here for you. ♡",
  openingButtonText: "Open Your Surprise 🎁",
};

/**
 * OWNER-ONLY ADMIN DASHBOARD CONFIG 🔐
 * - Open your private dashboard via URL hash `#admin` (e.g. http://localhost:5173/#admin)
 *   or by pressing Ctrl + Shift + A anywhere on the site.
 * - Change `passcode` below before sharing the link with your best friend!
 * - Optional: Paste a webhook URL (e.g. Formspree, Make, Pipedream, or custom API)
 *   into `webhookUrl` if you want replies & reactions sent to you across devices.
 */
export const ADMIN_CONFIG = {
  passcode: "1408",
  ownerLabel: "Creator Studio",
  webhookUrl: "",
};

/**
 * PERSISTENT CLOUD DATABASE CONFIG (SUPABASE) 🗄️
 * - Works locally out of the box via `database/db.json` + IndexedDB/localStorage.
 * - For permanent cross-device sync on Vercel, create a free Supabase project,
 *   run `supabase-schema.sql`, and set either Vercel Environment Variables
 *   (`VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`) or paste them below:
 */
export const DATABASE_CONFIG = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
};

export const MUSIC_CONFIG = {
  src: "/audio/birthday-melody.wav",
  title: "Our Little Song ♪",
  subtitle: "Soft Music Box & Warm Chords",
};

export const PHOTO_MEMORIES = [
  {
    id: "photo-1",
    src: "/photos/childhood-m1.jpg",
    caption: "Our little childhood selves ♡",
    note: "Look at us back then—little did we know we were starting a friendship that would last 7,035 days and counting.",
    date: "Childhood Memories",
    location: "Where It All Started",
    rotation: -3.5,
    tapeColor: "gingham-red",
  },
  {
    id: "photo-2",
    src: "/photos/M2.jpeg",
    caption: "Our first outing together. ♡",
    note: "Just two girls, a little adventure, endless giggles, and the beginning of so many beautiful memories.",
    date: "First Outing",
    location: "Where Adventures Began",
    rotation: 2.8,
    tapeColor: "bg-red-200/80",
  },
  {
    id: "photo-3",
    src: "/photos/M3.jpeg",
    caption: "Flowers feel even more special when they're from you. ♡",
    note: "You know how much I love getting flowers, but getting them from you hits differently. It's not just a flower, it's the love, thought, and little happiness that comes with it. 🌷❤️",
    date: "Sweetest Surprise",
    location: "Little Flower Moment",
    rotation: -2.2,
    tapeColor: "gingham-red",
  },
  {
    id: "photo-4",
    src: "/photos/M4.jpeg",
    caption: "My favourite face on every festive day. ♡",
    note: "No matter the occasion, having you by my side makes every celebration a little more special. The pictures, the laughter, the madness — my favourite part of every festival is making memories with you. 🥹❤️",
    date: "Festive Days",
    location: "Every Celebration",
    rotation: 3.6,
    tapeColor: "bg-red-300/75",
  },
  {
    id: "photo-5",
    src: "/photos/M5.jpeg",
    caption: "Garba night with you. ❤️",
    note: "Dancing our hearts out, matching steps, and you making sure I get all the special treatment. 😂 Honestly, every boyfriend duty, you do it better! 💗",
    date: "Garba Night",
    location: "Under The Lights",
    rotation: -4,
    tapeColor: "gingham-red",
  },
  {
    id: "photo-6",
    src: "/photos/M6.jpeg",
    caption: "You made my birthday feel extra special. ♡",
    note: "It's not even about the place or the plans, it's about how loved and special you made me feel that day. One of those memories I'll always keep close to my heart. 🥹❤️",
    date: "Birthday Magic",
    location: "Best Day Ever",
    rotation: 2.1,
    tapeColor: "bg-red-200/80",
  },
];

export const REEL_VIDEOS = [
  {
    id: "reel-1",
    src: "/videos/R1.mp4",
    poster: "/videos/R1-poster.jpg",
    caption: "The memories I will never get tired of.",
    date: "Reel 01 • Core Memory",
    tag: "Core Memory ♡",
  },
  {
    id: "reel-2",
    src: "/videos/R2.mp4",
    poster: "/videos/R2-poster.jpg",
    caption: "POV: Life is better with you.",
    date: "Reel 02 • Pure Joy",
    tag: "Comfort Zone ✨",
  },
  {
    id: "reel-3",
    src: "/videos/R3.mp4",
    poster: "/videos/R3-poster.jpg",
    caption: "Just two idiots making memories.",
    date: "Reel 03 • Best Chaos",
    tag: "Our Soundtrack 🎶",
  },
  {
    id: "reel-4",
    src: "/videos/R4.mp4",
    poster: "/videos/R4-poster.jpg",
    caption: "A little collection of my favourite moments.",
    date: "Reel 04 • Forever Us",
    tag: "Forever Keepsake 🎀",
  },
];

export const FEATURE_MOVIE = {
  id: "feature-movie-1",
  src: "/videos/F2.mp4",
  poster: undefined,
  eyebrow: "Now Showing • Feature Film",
  heading: "If I Could Keep One Thing Forever, It'd Be Us ♡",
  subtitle:
    "Through every phase, every little adventure and every version of ourselves, I'm so glad I've had you.",
  title: "Starring: Us Against The World",
  caption:
    "Every laugh, late-night drive, sunset walk, and candid snapshot stitched into one little film just for you.",
  durationLabel: "Birthday Premiere",
};

export const TIMELINE_EVENTS = [
  {
    id: "tl-1",
    date: "Day One",
    title: "The Beginning of Us",
    description:
      "I had no idea back then that a random hello would turn into my safest, happiest friendship. Somehow we just clicked instantly.",
    photo: "/photos/childhood-m1.jpg",
    badge: "Chapter 01",
  },
  {
    id: "tl-2",
    date: "First Snapshot",
    title: "Our Very First Photo Together",
    description:
      "Slightly blurry, awful lighting, zero posing—and still one of the dearest pictures I hold onto because it marks the start of everything.",
    photo: "/photos/M4.jpeg",
    badge: "Chapter 02",
  },
  {
    id: "tl-3",
    date: "Chaotic Era",
    title: "That One Uncontrollable Laughing Fit",
    description:
      "The day we laughed so hard over absolutely nothing that neither of us could breathe or speak a single normal sentence for ten minutes.",
    photo: "/photos/M2.jpeg",
    badge: "Chapter 03",
  },
  {
    id: "tl-4",
    date: "Sunny Hangouts",
    title: "Café Laughs & Floral Skies",
    description:
      "Silly selfies, pink bougainvillea overhead, and turning an ordinary afternoon hangout into the happiest part of my week.",
    photo: "/photos/M6.jpeg",
    badge: "Chapter 04",
  },
  {
    id: "tl-5",
    date: "Sweetest Comfort",
    title: "Little Roses & Safe Spaces",
    description:
      "Zero pretending, zero pressure—just leaning on each other and knowing we always have one another's back.",
    photo: "/photos/M3.jpeg",
    badge: "Chapter 05",
  },
  {
    id: "tl-6",
    date: "Today & Always",
    title: "Another Year of Celebrating You",
    description:
      "Look how far we've come—and my favourite part is knowing we still have so many unwritten chapters waiting ahead of us.",
    photo: "/photos/M5.jpeg",
    badge: "Chapter 06",
  },
];

export const HEARTFELT_MESSAGES = [
  {
    id: "msg-1",
    title: "A Little Thank You",
    subtitle: "Open when you forget how much you matter",
    accent: "from-white to-red-50",
    sealColor: "bg-red-600",
    body: "Thank you for being the person I can laugh with over the smallest things, share my stupidest thoughts with, and be completely myself around. Life has been so much more beautiful with you in it. I hope you never forget how special you are to me.",
  },
  {
    id: "msg-2",
    title: "Things I Love About You",
    subtitle: "A tiny list (it could honestly be a book)",
    accent: "from-red-50 to-white",
    sealColor: "bg-rose-600",
    body: "I love the way your eyes light up when you talk about something you care about, how you always notice the tiny details nobody else catches, and how your presence instantly makes any awkward or heavy day feel warm and easy again.",
  },
  {
    id: "msg-3",
    title: "A Reminder For You",
    subtitle: "Read this slowly",
    accent: "from-white via-rose-50/70 to-white",
    sealColor: "bg-red-500",
    body: "You are doing so much better than you think you are. You don't have to have everything figured out today, and you never have to carry everything alone. You are deeply loved, fiercely appreciated, and endlessly enough just as you are.",
  },
  {
    id: "msg-4",
    title: "If You Ever Feel Low",
    subtitle: "Emergency pocket hug",
    accent: "from-rose-50 to-red-50/60",
    sealColor: "bg-red-600",
    body: "On the quiet days when your mind feels too loud or heavy, call me—even at 2 AM, even if you don't know what to say. We can sit in silence, eat snacks, or talk about nothing at all until the storm passes. I'm always in your corner.",
  },
  {
    id: "msg-5",
    title: "One Promise From Me",
    subtitle: "Sealed & meant forever",
    accent: "from-white to-rose-50",
    sealColor: "bg-rose-700",
    body: "No matter how busy life gets, how far apart cities might stretch, or how many new seasons we walk through, I promise to always show up for you, cheer the loudest for your wins, and stay one message away whenever you need home.",
  },
  {
    id: "msg-6",
    title: "A Letter From My Heart",
    subtitle: "Just between us",
    accent: "from-red-50/80 to-white",
    sealColor: "bg-red-500",
    body: "If I could go back and choose my best friend all over again in every lifetime, I would still find you in a crowded room and pick you every single time. Growing alongside you has been one of the greatest privileges of my life.",
  },
];

export const REASONS_CARDS = [
  {
    id: "r-1",
    number: "01",
    title: "Your crazy sense of humour.",
    detail:
      "One look from you across the room is enough to make me lose it completely. Nobody else matches my exact brand of nonsense.",
  },
  {
    id: "r-2",
    number: "02",
    title: "How you always understand me.",
    detail:
      "Even when I stumble over my words or send a chaotic voice note, you always hear the feeling underneath it.",
  },
  {
    id: "r-3",
    number: "03",
    title: "The way you make ordinary days special.",
    detail:
      "A quick coffee run or a grocery errand somehow becomes a core memory the second you're there.",
  },
  {
    id: "r-4",
    number: "04",
    title: "Our endless conversations.",
    detail:
      "From life's deepest questions to totally unhinged 1 AM debates—I never run out of things to tell you.",
  },
  {
    id: "r-5",
    number: "05",
    title: "The comfort of having you around.",
    detail:
      "Zero pretending, zero pressure. Being with you feels like exhaling after holding your breath all week.",
  },
  {
    id: "r-6",
    number: "06",
    title: "Simply being YOU.",
    detail:
      "Your kindness, your warmth, your stubborn heart, your laugh—you make the world gentler just by existing in it.",
  },
];

export const HAPPINESS_JAR_NOTES = [
  "Friendly reminder: you are literally my favourite notification of the day ♡",
  "If friendship were a trophy, we'd have retired undefeated years ago.",
  "Your laugh is honestly top-tier serotonin. Never stop giggling at dumb jokes.",
  "Whenever you doubt yourself, remember how proud I am of everything you've overcome.",
  "I hope your coffee is always iced right and your playlist never skips a good song.",
  "You're the kind of friend people write entire books wishing they had.",
  "Note to self: go give my bestie a huge hug as soon as possible!",
  "Even on boring Tuesdays, talking to you feels like the best part of the week.",
];

export const FINAL_LETTER = {
  heading: "One Last Thing...",
  buttonText: "Read My Letter ♡",
  salutation: "To my forever person, my home, my safe space. ❤️",
  paragraphs: [
    "Happy 20th Birthday, my girl! 🥹❤️",
    "I honestly don't even know where to begin because how do you put a lifetime of memories, love, and emotions into one letter? We've literally grown up together. From being little kids with silly fights, endless laughter, stupid arguments, sharing secrets, making memories out of the smallest things, to growing up and figuring out life together. Somehow, through all these years, you've remained one of my favourite parts of it.",
    "You're my cousin by relation, but my sister, my best friend, and so much more by heart. You're the person who feels like home, no matter where I am. The one I can be my absolute craziest, weirdest, most vulnerable self around without ever having to think twice. With you, I never have to pretend, explain too much, or be someone I'm not. You're my safe space, and I hope you know how rare and precious that is.",
    "Sometimes I look at our old pictures and wonder how those two little girls grew up so fast. We had no idea what life had planned for us, but I'm so grateful that no matter how much things change, I get to have you beside me. We've seen each other through so many phases, and I hope we get to witness a thousand more. I want us to keep making memories, laughing until our stomachs hurt, having our little gossip sessions, annoying each other, celebrating every tiny achievement, and being there for each other through every version of life.",
    "As you turn 20, I wish you all the happiness that your heart can hold. I hope this new chapter brings you endless opportunities, beautiful experiences, genuine people, and everything you've ever secretly wished for. I hope you never doubt how special you are, how loved you are, and how much you deserve all the beautiful things life has to offer. And whenever life gets difficult, I hope you remember that you'll always have me, just as I've always had you.",
    "I may not say it every day, and I may not always express it perfectly, but I am so, so lucky to have you. Thank you for being my childhood, my constant, my comfort person, my favourite human, and my home. Thank you for making growing up a little more beautiful.",
    "And one thing I want you to know: no matter how old we get, how busy life becomes, how many new people we meet, or how far life takes us, you'll always be that little girl I've grown up with and the person I'll forever call my safe place.",
  ],
  closingHighlight:
    "Here's to 20, to growing up but never growing apart, and to a lifetime of us.\n\nI love you more than these words could ever explain. Happy birthday, my forever girl. ❤️",
  signature: "Always your person,\nYour D. 🫂❤️",
};

export const SECRET_SURPRISE = {
  title: "You Found The Secret Heart! 🎀",
  subtitle: "Official Certificate of Being The Best Human Alive",
  message:
    "Okay, the fact that you tapped the tiny secret heart 5 times means you're officially curious AND iconic. Bonus Birthday Coupon unlocked: redeemable anytime for a surprise treat, a late-night rant session, or an immediate iced coffee date—my treat, no expiration date!",
  badge: "VIP Bestie Forever • 100% Certified",
};

export const BOUQUET_DATA = {
  buttonText: "Open Your Bouquet 💐",
  tagTitle: "20th Birthday Blooms • Just For You",
  heading: "A Bouquet For My Forever Girl ♡",
  note: "You know how much you love flowers, so here is a little bouquet wrapped with 7,035 days of memories, stupid laughs, secrets, and endless love. Every petal is a thank you for always being my safe place, my sister by heart, and my favourite human.",
  signature: "Wrapped with all my love, Your D. ♥",
};

export const MESSAGE_CARD_DATA = {
  eyebrow: "Write Back ♡",
  heading: "Leave Me a Little Note 💌",
  subtitle: "A tiny note from your heart straight to mine.",
  placeholder: "Write a tiny note back to me...",
  moods: [
    "Loved ❤️",
    "Happy Tears 😭",
    "Smiling 😊",
    "Hug 🤗",
    "Obsessed 🎀",
  ],
};

export const PLAYLIST_PUZZLE = {
  eyebrow: "Little Challenge • Secret Link",
  heading: "Unlock Our Birthday Playlist 🎧",
  subtitle:
    "Put our photo puzzle back together to unlock the Spotify playlist I made just for you.",
  image: "/photos/P1.jpeg",
  playlistTitle: "If Our Friendship Had a Soundtrack ♡",
  unlockNote:
    "It would be a little crazy, a little emotional, full of happy vibes and completely us. Made this just for you, because even our memories deserve background music.",
  spotifyUrl:
    "https://open.spotify.com/playlist/0ThB4sLrPo8bzLqM8M4qB0?si=bOE4VsstQkesOTOtEN4pww&utm_source=copy-link&pi=CkupYQUjQQaxX",
};
