import { ADMIN_CONFIG, DATABASE_CONFIG } from "../data/memoriesData";

const STORAGE_KEY = "little_world_bestie_activity_v1";
const IDB_NAME = "little_world_persistent_db";
const IDB_STORE = "activity_state";

let currentDbMode = hasSupabaseConfig() ? "supabase" : "browser-db";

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
    playlistUnlockedAt: null,
    unlockedSecretAt: null,
    openedFinalLetterAt: null,
    happinessNotesTapped: 0,
  },
};

function hasSupabaseConfig() {
  return Boolean(
    DATABASE_CONFIG.supabaseUrl?.trim() &&
      DATABASE_CONFIG.supabaseAnonKey?.trim()
  );
}

export function getStorageMode() {
  return currentDbMode;
}

function normalizeState(raw) {
  return {
    ...structuredClone(DEFAULT_STATE),
    ...(raw || {}),
    likedPhotos: Array.isArray(raw?.likedPhotos) ? raw.likedPhotos : [],
    likedReels: Array.isArray(raw?.likedReels) ? raw.likedReels : [],
    openedLetters: Array.isArray(raw?.openedLetters) ? raw.openedLetters : [],
    flippedReasons: Array.isArray(raw?.flippedReasons)
      ? raw.flippedReasons
      : [],
    reactions: Array.isArray(raw?.reactions) ? raw.reactions : [],
    replies: Array.isArray(raw?.replies) ? raw.replies : [],
    milestones: {
      ...DEFAULT_STATE.milestones,
      ...(raw?.milestones || {}),
    },
  };
}

function mergeUniqueById(primary = [], secondary = []) {
  const map = new Map();
  for (const item of [...primary, ...secondary]) {
    if (item && item.id && !map.has(item.id)) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values()).sort((a, b) =>
    String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
  );
}

function mergeStates(localState, remoteState) {
  const a = normalizeState(localState);
  const b = normalizeState(remoteState);
  return {
    likedPhotos: mergeUniqueById(a.likedPhotos, b.likedPhotos),
    likedReels: mergeUniqueById(a.likedReels, b.likedReels),
    openedLetters: mergeUniqueById(a.openedLetters, b.openedLetters),
    flippedReasons: mergeUniqueById(a.flippedReasons, b.flippedReasons),
    reactions: mergeUniqueById(a.reactions, b.reactions),
    replies: mergeUniqueById(a.replies, b.replies),
    milestones: {
      openedSurpriseAt:
        a.milestones.openedSurpriseAt || b.milestones.openedSurpriseAt || null,
      bouquetOpenedAt:
        a.milestones.bouquetOpenedAt || b.milestones.bouquetOpenedAt || null,
      unlockedSecretAt:
        a.milestones.unlockedSecretAt || b.milestones.unlockedSecretAt || null,
      playlistUnlockedAt:
        a.milestones.playlistUnlockedAt ||
        b.milestones.playlistUnlockedAt ||
        null,
      openedFinalLetterAt:
        a.milestones.openedFinalLetterAt ||
        b.milestones.openedFinalLetterAt ||
        null,
      happinessNotesTapped: Math.max(
        a.milestones.happinessNotesTapped || 0,
        b.milestones.happinessNotesTapped || 0
      ),
    },
  };
}

// IndexedDB mirror so clearing localStorage alone doesn't wipe saved replies
function openIdb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function readIdbState() {
  try {
    const db = await openIdb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function writeIdbState(state) {
  try {
    const db = await openIdb();
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(state, STORAGE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore IDB errors
  }
}

function writeLocalSnapshot(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
  writeIdbState(state);
}

export function loadActivity() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return normalizeState(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function emitUpdate(state) {
  window.dispatchEvent(new CustomEvent("activity-updated", { detail: state }));
}

function buildStateFromSupabaseRows(rows = []) {
  const acc = structuredClone(DEFAULT_STATE);
  const photoLikeMap = new Map();
  const reelLikeMap = new Map();

  // Process chronologically oldest -> newest so latest toggle wins for likes
  const sorted = [...rows].sort((a, b) =>
    String(a.created_at || "").localeCompare(String(b.created_at || ""))
  );

  for (const row of sorted) {
    const p = row.payload || {};
    const createdAt = row.created_at || p.createdAt || new Date().toISOString();

    switch (row.event_type) {
      case "reply":
        acc.replies.unshift({
          id: row.id,
          targetType: row.target_type,
          targetId: row.target_id,
          targetTitle: row.target_title,
          message: p.message || "",
          createdAt,
        });
        break;
      case "reaction":
        acc.reactions.unshift({
          id: row.id,
          targetType: row.target_type,
          targetId: row.target_id,
          targetTitle: row.target_title,
          emoji: p.emoji || "❤️",
          createdAt,
        });
        break;
      case "photo_liked":
        photoLikeMap.set(row.target_id, {
          id: row.target_id,
          title: row.target_title,
          src: p.src || "",
          createdAt,
        });
        break;
      case "photo_unliked":
        photoLikeMap.delete(row.target_id);
        break;
      case "reel_liked":
        reelLikeMap.set(row.target_id, {
          id: row.target_id,
          title: row.target_title,
          poster: p.poster || "",
          createdAt,
        });
        break;
      case "reel_unliked":
        reelLikeMap.delete(row.target_id);
        break;
      case "letter_opened":
        if (!acc.openedLetters.some((l) => l.id === row.target_id)) {
          acc.openedLetters.unshift({
            id: row.target_id,
            title: row.target_title,
            createdAt,
          });
        }
        break;
      case "reason_flipped":
        if (!acc.flippedReasons.some((r) => r.id === row.target_id)) {
          acc.flippedReasons.unshift({
            id: row.target_id,
            title: row.target_title,
            createdAt,
          });
        }
        break;
      case "milestone":
        if (p.key === "happinessNotesTapped") {
          acc.milestones.happinessNotesTapped += 1;
        } else if (p.key && !acc.milestones[p.key]) {
          acc.milestones[p.key] = createdAt;
        }
        break;
      default:
        break;
    }
  }

  acc.likedPhotos = Array.from(photoLikeMap.values()).reverse();
  acc.likedReels = Array.from(reelLikeMap.values()).reverse();
  return acc;
}

async function insertSupabaseEvent(eventPayload) {
  if (!hasSupabaseConfig() || !eventPayload) return;
  const baseUrl = DATABASE_CONFIG.supabaseUrl.replace(/\/+$/, "");
  const key = DATABASE_CONFIG.supabaseAnonKey;

  const row = {
    id:
      eventPayload.id ||
      `ev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    event_type: eventPayload.type,
    target_type: eventPayload.targetType || null,
    target_id: eventPayload.targetId || null,
    target_title: eventPayload.targetTitle || eventPayload.target || null,
    payload: eventPayload.payload || {},
    created_at: eventPayload.createdAt || new Date().toISOString(),
  };

  try {
    await fetch(`${baseUrl}/rest/v1/birthday_events`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
  } catch {
    // Ignore transient network errors; local snapshot remains safe
  }
}

export async function hydrateActivityFromDb() {
  let merged = loadActivity();

  // 1. Restore from IndexedDB if localStorage was wiped
  const idbData = await readIdbState();
  if (idbData) {
    merged = mergeStates(merged, idbData);
  }

  // 2. Pull from Supabase Cloud DB if configured
  if (hasSupabaseConfig()) {
    try {
      const baseUrl = DATABASE_CONFIG.supabaseUrl.replace(/\/+$/, "");
      const key = DATABASE_CONFIG.supabaseAnonKey;
      const res = await fetch(
        `${baseUrl}/rest/v1/birthday_events?select=*&order=created_at.desc`,
        {
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`,
          },
        }
      );
      if (res.ok) {
        const rows = await res.json();
        const cloudState = buildStateFromSupabaseRows(rows);
        merged = mergeStates(cloudState, merged);
        currentDbMode = "supabase";
      }
    } catch {
      // Fallback to local disk / IDB
    }
  } else {
    // 3. Pull from Local Disk DB (/api/activity -> database/db.json) when running locally
    try {
      const res = await fetch("/api/activity", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json?.data) {
          merged = mergeStates(json.data, merged);
          currentDbMode = "local-disk";
          // Push back any browser-only items so disk DB stays 100% synced
          fetch("/api/activity", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(merged),
          }).catch(() => {});
        }
      }
    } catch {
      // Static deploy without local disk API or Supabase keys
    }
  }

  writeLocalSnapshot(merged);
  emitUpdate(merged);
  return merged;
}

function saveAndSync(nextState, eventPayload) {
  const normalized = normalizeState(nextState);
  writeLocalSnapshot(normalized);

  // Persist to Local Disk DB (/api/activity) if running on dev/preview server
  fetch("/api/activity", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(normalized),
  })
    .then((res) => {
      if (res.ok && !hasSupabaseConfig()) {
        currentDbMode = "local-disk";
      }
    })
    .catch(() => {});

  // Persist to Supabase Cloud DB if configured
  if (hasSupabaseConfig() && eventPayload) {
    insertSupabaseEvent(eventPayload);
  }

  // Optional custom webhook forwarder
  if (ADMIN_CONFIG.webhookUrl && eventPayload) {
    fetch(ADMIN_CONFIG.webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: eventPayload,
        timestamp: new Date().toISOString(),
        summary: {
          totalReplies: normalized.replies.length,
          totalReactions: normalized.reactions.length,
          likedPhotos: normalized.likedPhotos.length,
          likedReels: normalized.likedReels.length,
        },
      }),
    }).catch(() => {});
  }

  emitUpdate(normalized);
  return normalized;
}

export function togglePhotoLike(photo) {
  const state = loadActivity();
  const exists = state.likedPhotos.some((p) => p.id === photo.id);
  const createdAt = new Date().toISOString();
  const likedPhotos = exists
    ? state.likedPhotos.filter((p) => p.id !== photo.id)
    : [
        {
          id: photo.id,
          title: photo.caption,
          src: photo.src,
          createdAt,
        },
        ...state.likedPhotos,
      ];
  return saveAndSync(
    { ...state, likedPhotos },
    {
      type: exists ? "photo_unliked" : "photo_liked",
      targetType: "photo",
      targetId: photo.id,
      targetTitle: photo.caption,
      payload: { src: photo.src },
      createdAt,
    }
  );
}

export function toggleReelLike(reel) {
  const state = loadActivity();
  const exists = state.likedReels.some((r) => r.id === reel.id);
  const createdAt = new Date().toISOString();
  const likedReels = exists
    ? state.likedReels.filter((r) => r.id !== reel.id)
    : [
        {
          id: reel.id,
          title: reel.caption,
          poster: reel.poster,
          createdAt,
        },
        ...state.likedReels,
      ];
  return saveAndSync(
    { ...state, likedReels },
    {
      type: exists ? "reel_unliked" : "reel_liked",
      targetType: "reel",
      targetId: reel.id,
      targetTitle: reel.caption,
      payload: { poster: reel.poster },
      createdAt,
    }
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
    {
      id: entry.id,
      type: "reaction",
      targetType,
      targetId,
      targetTitle,
      payload: { emoji },
      createdAt: entry.createdAt,
    }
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
    {
      id: entry.id,
      type: "reply",
      targetType,
      targetId,
      targetTitle,
      payload: { message: trimmed },
      createdAt: entry.createdAt,
    }
  );
}

export function recordLetterOpened(msg) {
  const state = loadActivity();
  if (state.openedLetters.some((l) => l.id === msg.id)) return state;
  const createdAt = new Date().toISOString();
  const openedLetters = [{ id: msg.id, title: msg.title, createdAt }, ...state.openedLetters];
  return saveAndSync(
    { ...state, openedLetters },
    {
      type: "letter_opened",
      targetType: "envelope",
      targetId: msg.id,
      targetTitle: msg.title,
      createdAt,
    }
  );
}

export function recordReasonFlipped(reason) {
  const state = loadActivity();
  if (state.flippedReasons.some((r) => r.id === reason.id)) return state;
  const createdAt = new Date().toISOString();
  const flippedReasons = [
    { id: reason.id, title: reason.title, createdAt },
    ...state.flippedReasons,
  ];
  return saveAndSync(
    { ...state, flippedReasons },
    {
      type: "reason_flipped",
      targetType: "reason",
      targetId: reason.id,
      targetTitle: reason.title,
      createdAt,
    }
  );
}

export function recordMilestone(key) {
  const state = loadActivity();
  const milestones = { ...state.milestones };
  const createdAt = new Date().toISOString();
  if (key === "happinessNotesTapped") {
    milestones.happinessNotesTapped = (milestones.happinessNotesTapped || 0) + 1;
  } else if (!milestones[key]) {
    milestones[key] = createdAt;
  } else {
    return state;
  }
  return saveAndSync(
    { ...state, milestones },
    {
      type: "milestone",
      targetType: "milestone",
      targetId: key,
      targetTitle: key,
      payload: { key },
      createdAt,
    }
  );
}
