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
  // Date your friendship started (used for the live "Days of Friendship" counter — 2007-09-10 = 7,035 days on 2026-12-14)
  friendshipStartDate: "2007-09-10",
  openingHeading: "To My Favourite Human, Happy Birthday! ♡",
  openingSubtitle:
    "A little corner of the internet, made with lots of love, just for you.",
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
    note: "Look at us back then—little did we know we were starting a friendship that would last 7,035+ days and counting.",
    date: "Childhood Memories",
    location: "Where It All Started",
    rotation: -3.5,
    tapeColor: "gingham-red",
  },
  {
    id: "photo-2",
    src: "/photos/memory-2.jpg",
    caption: "We really have the best kind of chaos.",
    note: "Fairy lights, burnt popcorn, three unfinished movies, and talking until 3 AM.",
    date: "Late Night Sleepover",
    location: "Blanket Fort HQ",
    rotation: 2.8,
    tapeColor: "bg-red-200/80",
  },
  {
    id: "photo-3",
    src: "/photos/memory-3.jpg",
    caption: "Some moments deserve to be kept forever.",
    note: "Pink skies, salty wind, and the feeling that everything is okay as long as you're beside me.",
    date: "Golden Hour Walk",
    location: "By The Boardwalk",
    rotation: -2.2,
    tapeColor: "gingham-red",
  },
  {
    id: "photo-4",
    src: "/photos/memory-4.jpg",
    caption: "Make the biggest wish today, okay?",
    note: "You deserve every warm light, every sweet surprise, and every dream coming true.",
    date: "Celebration Time",
    location: "Your Special Day",
    rotation: 3.6,
    tapeColor: "bg-red-300/75",
  },
  {
    id: "photo-5",
    src: "/photos/memory-5.jpg",
    caption: "If I could relive one day, this would be one of them.",
    note: "Melting ice cream on vintage steps and laughing before the camera even clicked.",
    date: "Warm Weekend",
    location: "Old Town Steps",
    rotation: -4,
    tapeColor: "gingham-red",
  },
  {
    id: "photo-6",
    src: "/photos/memory-6.jpg",
    caption: "Midnight drives & terrible car karaoke.",
    note: "Honestly, nowhere to be and everywhere to go is my favourite genre with you.",
    date: "Twilight Drive",
    location: "Highway Lights",
    rotation: 2.1,
    tapeColor: "bg-red-200/80",
  },
];

export const REEL_VIDEOS = [
  {
    id: "reel-1",
    src: "/videos/memory-1.mp4",
    poster: "/photos/memory-1.jpg",
    caption: "The memories I will never get tired of.",
    date: "Little Coffee Dates",
    tag: "Core Memory ♡",
  },
  {
    id: "reel-2",
    src: "/videos/memory-2.mp4",
    poster: "/photos/memory-2.jpg",
    caption: "POV: Life is better with you.",
    date: "Fairy-Light Nights",
    tag: "Comfort Zone ✨",
  },
  {
    id: "reel-3",
    src: "/videos/memory-3.mp4",
    poster: "/photos/memory-3.jpg",
    caption: "Just two idiots making memories.",
    date: "Sunset Walks",
    tag: "Our Soundtrack 🎶",
  },
  {
    id: "reel-4",
    src: "/videos/memory-4.mp4",
    poster: "/photos/memory-4.jpg",
    caption: "A little collection of my favourite moments.",
    date: "Birthday Magic",
    tag: "Forever Keepsake 🎀",
  },
];

export const FEATURE_MOVIE = {
  id: "feature-movie-1",
  src: "/videos/our-movie.mp4",
  poster: "/photos/memory-3.jpg",
  eyebrow: "Now Showing • Feature Film",
  heading: "Our Friendship: The Movie 🎥",
  subtitle:
    "Grab your snacks, hit play, and watch our favourite chapters unfold on the big screen.",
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
    photo: "/photos/memory-5.jpg",
    badge: "Chapter 02",
  },
  {
    id: "tl-3",
    date: "Chaotic Era",
    title: "That One Uncontrollable Laughing Fit",
    description:
      "The day we laughed so hard over absolutely nothing that neither of us could breathe or speak a single normal sentence for ten minutes.",
    photo: "/photos/memory-2.jpg",
    badge: "Chapter 03",
  },
  {
    id: "tl-4",
    date: "Unforgettable Outing",
    title: "Golden Hour & Sunset Walks",
    description:
      "Walking until our feet hurt, sharing headphones, taking way too many sky photos, and feeling like the whole world slowed down for us.",
    photo: "/photos/memory-3.jpg",
    badge: "Chapter 04",
  },
  {
    id: "tl-5",
    date: "Midnight Drives",
    title: "Deep Talks & Terrible Playlists",
    description:
      "Iced drinks in the cup holders, city lights blurring past the window, and turning a 15-minute errand into a two-hour therapy session.",
    photo: "/photos/memory-6.jpg",
    badge: "Chapter 05",
  },
  {
    id: "tl-6",
    date: "Today & Always",
    title: "Another Year of Celebrating You",
    description:
      "Look how far we've come—and my favourite part is knowing we still have so many unwritten chapters waiting ahead of us.",
    photo: "/photos/memory-4.jpg",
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
  salutation: "Dearest Best Friend,",
  paragraphs: [
    "Happy Birthday to the person who has seen all my best days, my messiest days, and every unfiltered moment in between—and somehow loved me through all of them.",
    "Putting this little world together made me realize just how many tiny snapshots, inside jokes, late-night talks, and quiet acts of kindness we've collected together. Every photo here is only a fraction of how much joy you've brought into my life.",
    "As you step into a brand new year of your life, my biggest wish for you is peace that stays, laughter that hurts your cheeks, people who cherish your heart the way you cherish theirs, and mornings where you wake up excited for what's ahead.",
    "Thank you for being my safe place, my loudest cheerleader, and the kindest soul I know. I'm so grateful I get to walk through life calling you my best friend.",
  ],
  closingHighlight:
    "Happy Birthday Once Again!\nNo matter where life takes us, I hope we always find our way back to these little moments, these silly laughs, and this beautiful friendship.",
  signature: "Always your person ♡",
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
  tagTitle: "Freshly Picked For You",
  heading: "A Forever Bouquet ♡",
  note: "Because real flowers eventually fade, I wrapped you a red & white bouquet that stays blooming whenever you open this page. You deserve all the roses in the world today.",
  signature: "Picked with love, just for you ♥",
};

export const MESSAGE_CARD_DATA = {
  eyebrow: "Write Back To Me",
  heading: "Leave Me a Little Note 💌",
  subtitle:
    "Before you close this memory box, write whatever is on your heart right now—a wish, a laugh, or a reply straight to me.",
  placeholder:
    "Write anything you want to tell me... your favourite memory here, how you're feeling today, or an immediate coffee demand ♥",
  moods: [
    "Feeling Loved 🥹",
    "Happy Tears 😭",
    "Smiling So Big 😊",
    "Need a Hug 🫂",
    "Best Gift Ever 🎀",
  ],
};
