import { ADMIN_CONFIG } from "../data/memoriesData";

const STORAGE_KEY = "little_world_bestie_activity_v1";

const DEFAULT_STATE = {
  likedPhotos: [],
  likedReels: [],
  openedLetters: [],
  flippedReasons: [],
  reactions: [], // { id, targetType, targetId, targetTitle, emoji, createdAt }
  replies: [], // { id, targetType, targetId, targetTitle, message, createdAt }
  milestones: {
    openedSurpriseAt: null,
    bouquetOpenedAt: null,
    unlockedSecretAt: null,
    openedFinalLetterAt: null,
    happinessNotesTapped: 0,
  },
};

export function loadActivity() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      milestones: {
        ...DEFAULT_STATE.milestones,
        ...(parsed.milestones || {}),
      },
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveAndSync(nextState, eventPayload) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore storage quota errors
  }

  // Optional remote webhook/cloud sync when configured in memoriesData.js
  if (ADMIN_CONFIG.webhookUrl && eventPayload) {
    fetch(ADMIN_CONFIG.webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: eventPayload,
        timestamp: new Date().toISOString(),
        summary: {
          totalReplies: nextState.replies.length,
          totalReactions: nextState.reactions.length,
          likedPhotos: nextState.likedPhotos.length,
          likedReels: nextState.likedReels.length,
        },
      }),
    }).catch(() => {});
  }

  window.dispatchEvent(new CustomEvent("activity-updated", { detail: nextState }));
  return nextState;
}

export function togglePhotoLike(photo) {
  const state = loadActivity();
  const exists = state.likedPhotos.some((p) => p.id === photo.id);
  const likedPhotos = exists
    ? state.likedPhotos.filter((p) => p.id !== photo.id)
    : [
        {
          id: photo.id,
          title: photo.caption,
          src: photo.src,
          createdAt: new Date().toISOString(),
        },
        ...state.likedPhotos,
      ];
  return saveAndSync(
    { ...state, likedPhotos },
    { type: exists ? "photo_unliked" : "photo_liked", target: photo.caption }
  );
}

export function toggleReelLike(reel) {
  const state = loadActivity();
  const exists = state.likedReels.some((r) => r.id === reel.id);
  const likedReels = exists
    ? state.likedReels.filter((r) => r.id !== reel.id)
    : [
        {
          id: reel.id,
          title: reel.caption,
          poster: reel.poster,
          createdAt: new Date().toISOString(),
        },
        ...state.likedReels,
      ];
  return saveAndSync(
    { ...state, likedReels },
    { type: exists ? "reel_unliked" : "reel_liked", target: reel.caption }
  );
}

export function addReaction({ targetType, targetId, targetTitle, emoji }) {
  const state = loadActivity();
  const entry = {
    id: `rx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    targetType,
    targetId,
    targetTitle,
    emoji,
    createdAt: new Date().toISOString(),
  };
  return saveAndSync(
    { ...state, reactions: [entry, ...state.reactions] },
    { type: "reaction", ...entry }
  );
}

export function addReply({ targetType, targetId, targetTitle, message }) {
  const trimmed = message.trim();
  if (!trimmed) return loadActivity();
  const state = loadActivity();
  const entry = {
    id: `rp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    targetType,
    targetId,
    targetTitle,
    message: trimmed,
    createdAt: new Date().toISOString(),
  };
  return saveAndSync(
    { ...state, replies: [entry, ...state.replies] },
    { type: "reply", ...entry }
  );
}

export function recordLetterOpened(msg) {
  const state = loadActivity();
  if (state.openedLetters.some((l) => l.id === msg.id)) return state;
  const openedLetters = [
    { id: msg.id, title: msg.title, createdAt: new Date().toISOString() },
    ...state.openedLetters,
  ];
  return saveAndSync({ ...state, openedLetters }, { type: "letter_opened", target: msg.title });
}

export function recordReasonFlipped(reason) {
  const state = loadActivity();
  if (state.flippedReasons.some((r) => r.id === reason.id)) return state;
  const flippedReasons = [
    { id: reason.id, title: reason.title, createdAt: new Date().toISOString() },
    ...state.flippedReasons,
  ];
  return saveAndSync({ ...state, flippedReasons });
}

export function recordMilestone(key) {
  const state = loadActivity();
  const milestones = { ...state.milestones };
  if (key === "happinessNotesTapped") {
    milestones.happinessNotesTapped = (milestones.happinessNotesTapped || 0) + 1;
  } else if (!milestones[key]) {
    milestones[key] = new Date().toISOString();
  }
  return saveAndSync({ ...state, milestones });
}

export function clearAllActivity() {
  const empty = structuredClone(DEFAULT_STATE);
  return saveAndSync(empty);
}
