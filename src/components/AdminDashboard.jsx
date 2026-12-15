import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clapperboard,
  Database,
  Download,
  Eye,
  EyeOff,
  Flower2,
  Heart,
  Lock,
  LogOut,
  MailOpen,
  MailPlus,
  MessageSquareHeart,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Stamp,
} from "lucide-react";
import { ADMIN_CONFIG, FEATURE_MOVIE, SITE_CONFIG } from "../data/memoriesData";
import {
  getStorageMode,
  hydrateActivityFromDb,
  loadActivity,
} from "../utils/activityStore";
import { FloatingDecorations } from "./FloatingDecorations";

const SESSION_AUTH_KEY = "little_world_owner_authed";

function formatTimestamp(iso) {
  if (!iso) return "Pending";
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function getTargetLabel(type) {
  switch (type) {
    case "direct-message":
      return "Direct Note 💌";
    case "photo":
      return "Photo Polaroid 📸";
    case "reel":
      return "Video Reel 🎬";
    case "movie":
      return "Feature Movie 🎥";
    case "envelope":
      return "Heartfelt Envelope ✉️";
    case "reason":
      return "Reason Card ♥";
    case "final-letter":
      return "Final Letter 💗";
    case "bouquet":
      return "Pop-Up Bouquet 💐";
    default:
      return type;
  }
}

export function AdminDashboard({ onExit }) {
  const [isUnlocked, setIsUnlocked] = useState(
    () => sessionStorage.getItem(SESSION_AUTH_KEY) === "true"
  );
  const [passcodeInput, setPasscodeInput] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [activity, setActivity] = useState(loadActivity);
  const [dbMode, setDbMode] = useState(getStorageMode);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const sync = () => {
      setActivity(loadActivity());
      setDbMode(getStorageMode());
    };
    hydrateActivityFromDb().then(sync);
    window.addEventListener("activity-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("activity-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const handleRefreshDb = async () => {
    setIsRefreshing(true);
    const updated = await hydrateActivityFromDb();
    setActivity(updated);
    setDbMode(getStorageMode());
    setIsRefreshing(false);
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passcodeInput.trim() === ADMIN_CONFIG.passcode) {
      sessionStorage.setItem(SESSION_AUTH_KEY, "true");
      setIsUnlocked(true);
      setAuthError(false);
      setPasscodeInput("");
      setActivity(loadActivity());
    } else {
      setAuthError(true);
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(SESSION_AUTH_KEY);
    setIsUnlocked(false);
    onExit();
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(activity, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bestie-reactions-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const q = searchQuery.trim().toLowerCase();

  const directMessages = useMemo(() => {
    const list = activity.replies.filter((r) => r.targetType === "direct-message");
    if (!q) return list;
    return list.filter((r) => r.message.toLowerCase().includes(q));
  }, [activity.replies, q]);

  const itemReplies = useMemo(() => {
    const list = activity.replies.filter((r) => r.targetType !== "direct-message");
    if (!q) return list;
    return list.filter(
      (r) =>
        r.message.toLowerCase().includes(q) ||
        r.targetTitle.toLowerCase().includes(q) ||
        r.targetType.toLowerCase().includes(q)
    );
  }, [activity.replies, q]);

  const filteredReactions = useMemo(() => {
    if (!q) return activity.reactions;
    return activity.reactions.filter(
      (r) =>
        r.targetTitle.toLowerCase().includes(q) ||
        r.emoji.includes(q) ||
        r.targetType.toLowerCase().includes(q)
    );
  }, [activity.reactions, q]);

  const lovedMovie = activity.likedReels.find((r) => r.id === FEATURE_MOVIE.id);
  const likedOnlyReels = activity.likedReels.filter(
    (r) => r.id !== FEATURE_MOVIE.id
  );
  const totalLikes = activity.likedPhotos.length + activity.likedReels.length;

  if (!isUnlocked) {
    return (
      <div className="dreamy-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
        <FloatingDecorations cursorEnabled />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="airmail-border relative z-10 w-full max-w-md rounded-[32px] p-[5px] shadow-2xl"
        >
          <div className="rounded-[27px] bg-white p-7 text-center sm:p-9">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-red-100 bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-lg shadow-red-200">
              <Lock className="h-6 w-6" />
            </div>

            <span className="mt-4 inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-semibold text-red-600 uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Owner Only Access
            </span>

            <h1 className="font-display mt-3 text-3xl font-semibold text-[#2D1219]">
              {ADMIN_CONFIG.ownerLabel}
            </h1>
            <p className="mt-2 text-sm text-[#6B3A46]">
              Private keepsake dashboard for {SITE_CONFIG.senderName} — enter your passcode to read her notes, likes, and reactions.
            </p>

            <form onSubmit={handleUnlock} className="mt-6 space-y-3 text-left">
              <div className="relative">
                <input
                  type={showPasscode ? "text" : "password"}
                  value={passcodeInput}
                  onChange={(e) => {
                    setPasscodeInput(e.target.value);
                    setAuthError(false);
                  }}
                  placeholder="Enter owner passcode..."
                  autoFocus
                  className={`w-full rounded-2xl border bg-red-50/30 px-4 py-3 pr-11 text-sm text-[#2D1219] outline-none transition focus:bg-white focus:ring-2 ${
                    authError
                      ? "border-red-500 focus:ring-red-200"
                      : "border-red-200 focus:border-red-400 focus:ring-red-100"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((v) => !v)}
                  aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#7E4855] hover:text-red-600"
                >
                  {showPasscode ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {authError && (
                <p className="text-xs font-semibold text-red-600">
                  Incorrect passcode. Check ADMIN_CONFIG.passcode in memoriesData.js.
                </p>
              )}

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-gradient-to-r from-red-500 to-rose-600 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:opacity-95"
              >
                Unlock Private Dashboard ♥
              </button>
            </form>

            <button
              type="button"
              onClick={onExit}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#7E4855] hover:text-red-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Birthday Surprise</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="dreamy-bg relative min-h-screen overflow-x-hidden px-4 py-6 sm:px-6 sm:py-10">
      <FloatingDecorations cursorEnabled />

      <div className="relative z-10 mx-auto max-w-6xl space-y-6">
        {/* Top Bar with Airmail Accent */}
        <div className="airmail-border rounded-[30px] p-[4px] shadow-lg shadow-red-100/70">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[26px] bg-white/95 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 text-white shadow-sm">
                <Heart className="h-5 w-5 fill-white" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-semibold text-[#2D1219] sm:text-3xl">
                    {ADMIN_CONFIG.ownerLabel}
                  </h1>
                  <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-600">
                    For {SITE_CONFIG.friendName}’s Surprise
                  </span>
                </div>
                <p className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B3A46]">
                  <Database className="h-3.5 w-3.5 text-red-500" />
                  <span>
                    {dbMode === "supabase"
                      ? "Connected to Supabase Cloud Database • Replies are permanently saved & non-deletable"
                      : dbMode === "local-disk"
                        ? "Connected to Local Disk Database (database/db.json) • Saved permanently across refreshes"
                        : "Persistent Browser DB (IndexedDB + LocalStorage) • Add Supabase keys in memoriesData.js or Vercel env for cloud sync"}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRefreshDb}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-[#5A2935] transition hover:bg-red-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-red-500 ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                />
                <span>{isRefreshing ? "Syncing..." : "Sync DB"}</span>
              </button>

              <button
                type="button"
                onClick={handleExport}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-[#5A2935] transition hover:bg-red-50"
              >
                <Download className="h-3.5 w-3.5 text-red-500" />
                <span>Export JSON</span>
              </button>

              <button
                type="button"
                onClick={onExit}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Site</span>
              </button>

              <button
                type="button"
                onClick={handleLock}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Lock</span>
              </button>
            </div>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Notes & Replies",
              value: activity.replies.length,
              icon: MessageSquareHeart,
              sub: `${directMessages.length} direct • ${itemReplies.length} on memories`,
            },
            {
              label: "Likes & Hearts",
              value: totalLikes,
              icon: Heart,
              sub: `${activity.likedPhotos.length} photos • ${likedOnlyReels.length} reels • ${lovedMovie ? "1 movie" : "0 movie"}`,
            },
            {
              label: "Emoji Reactions",
              value: activity.reactions.length,
              icon: Sparkles,
              sub: "Across letters, bouquet & cards",
            },
            {
              label: "Letters & Cards",
              value:
                activity.openedLetters.length + activity.flippedReasons.length,
              icon: MailOpen,
              sub: `${activity.openedLetters.length} envelopes • ${activity.flippedReasons.length} cards`,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-3xl border border-red-200/80 bg-white/95 p-5 shadow-sm shadow-red-100/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#7E4855]">
                    {stat.label}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="font-display mt-2 text-3xl font-bold text-[#2D1219]">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] text-[#8C4E5B]">{stat.sub}</div>
              </div>
            );
          })}
        </div>

        {/* Filter Tabs + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-red-200/80 bg-white/95 p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: "All Activity" },
              {
                id: "direct",
                label: `Direct Notes (${directMessages.length})`,
              },
              { id: "replies", label: `Replies (${itemReplies.length})` },
              { id: "likes", label: `Likes (${totalLikes})` },
              {
                id: "reactions",
                label: `Reactions (${activity.reactions.length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-red-500 text-white shadow-xs"
                    : "bg-red-50/70 text-[#5A2935] hover:bg-red-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-red-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes, replies, moods..."
              className="w-full rounded-full border border-red-200 bg-red-50/30 py-1.5 pr-4 pl-8 text-xs text-[#2D1219] outline-none focus:border-red-400 focus:bg-white"
            />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left 2 Cols */}
          <div className="space-y-6 lg:col-span-2">
            {/* Direct Postcard Messages from "Leave Me a Little Note 💌" */}
            {(activeTab === "all" || activeTab === "direct") && (
              <div className="airmail-border rounded-[30px] p-[4px] shadow-sm">
                <div className="stationery-paper rounded-[26px] p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MailPlus className="h-5 w-5 text-red-500" />
                      <h2 className="font-display text-2xl font-semibold text-[#2D1219]">
                        Notes She Sent Straight To You 💌
                      </h2>
                    </div>
                    <Stamp className="h-5 w-5 text-red-400" />
                  </div>

                  {directMessages.length === 0 ? (
                    <p className="mt-4 rounded-2xl border border-dashed border-red-200 bg-white/85 p-5 text-center text-sm text-[#7E4855]">
                      No direct notes yet. Messages she sends from the “Leave Me a Little Note 💌” postcard will appear here.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {directMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className="rounded-2xl border-2 border-red-200 bg-white/95 p-4 shadow-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="rounded-full bg-red-500 px-3 py-0.5 font-semibold text-white">
                              {getTargetLabel(msg.targetType)}
                            </span>
                            <span className="text-[#8C4E5B]">
                              {formatTimestamp(msg.createdAt)}
                            </span>
                          </div>
                          <p className="font-hand mt-3 text-2xl leading-snug text-[#2D1219]">
                            “{msg.message}”
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Replies on Photos, Reels, Movie, Envelopes, Cards & Final Letter */}
            {(activeTab === "all" || activeTab === "replies") && (
              <div className="rounded-3xl border border-red-200/80 bg-white/95 p-6 shadow-sm">
                <h2 className="font-display text-2xl font-semibold text-[#2D1219]">
                  Replies on Memories, Movie & Letters ✨
                </h2>
                {itemReplies.length === 0 ? (
                  <p className="mt-3 rounded-2xl border border-dashed border-red-200 bg-red-50/30 p-5 text-center text-sm text-[#7E4855]">
                    No memory replies yet. Notes left inside Polaroids, Reels, Our Movie, Envelopes, Reason Cards, or the Final Letter will appear here.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {itemReplies.map((reply) => (
                      <div
                        key={reply.id}
                        className="rounded-2xl border border-red-100 bg-gradient-to-r from-red-50/50 to-white p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-600">
                            {getTargetLabel(reply.targetType)} • {reply.targetTitle}
                          </span>
                          <span className="text-[#8C4E5B]">
                            {formatTimestamp(reply.createdAt)}
                          </span>
                        </div>
                        <p className="font-hand mt-2.5 text-2xl leading-snug text-[#2D1219]">
                          “{reply.message}”
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Emoji Reactions */}
            {(activeTab === "all" || activeTab === "reactions") && (
              <div className="rounded-3xl border border-red-200/80 bg-white/95 p-6 shadow-sm">
                <h2 className="font-display text-2xl font-semibold text-[#2D1219]">
                  Emoji Reactions ♥
                </h2>
                {filteredReactions.length === 0 ? (
                  <p className="mt-3 rounded-2xl border border-dashed border-red-200 bg-red-50/30 p-5 text-center text-sm text-[#7E4855]">
                    No emoji reactions recorded yet.
                  </p>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {filteredReactions.map((rx) => (
                      <div
                        key={rx.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-red-100 bg-red-50/30 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-[#2D1219]">
                            {rx.targetTitle}
                          </div>
                          <div className="text-[11px] text-[#7E4855]">
                            {getTargetLabel(rx.targetType)} •{" "}
                            {formatTimestamp(rx.createdAt)}
                          </div>
                        </div>
                        <span className="text-2xl">{rx.emoji}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Liked Photos, Reels & Feature Movie */}
            {(activeTab === "all" || activeTab === "likes") && (
              <div className="rounded-3xl border border-red-200/80 bg-white/95 p-6 shadow-sm">
                <h2 className="font-display text-2xl font-semibold text-[#2D1219]">
                  Liked Photos, Reels & Movie ❤️
                </h2>
                {totalLikes === 0 ? (
                  <p className="mt-3 rounded-2xl border border-dashed border-red-200 bg-red-50/30 p-5 text-center text-sm text-[#7E4855]">
                    No liked photos, reels, or movies yet.
                  </p>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {lovedMovie && (
                      <div className="flex items-center gap-3 rounded-2xl border-2 border-red-200 bg-red-50/50 p-2.5 sm:col-span-2">
                        <img
                          src={lovedMovie.poster}
                          alt={lovedMovie.title}
                          className="h-14 w-20 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 uppercase">
                            <Clapperboard className="h-3 w-3" />
                            Feature Movie Loved ♥
                          </span>
                          <p className="truncate text-sm font-semibold text-[#2D1219]">
                            {lovedMovie.title}
                          </p>
                          <p className="text-[11px] text-[#7E4855]">
                            {formatTimestamp(lovedMovie.createdAt)}
                          </p>
                        </div>
                      </div>
                    )}

                    {activity.likedPhotos.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50/30 p-2.5"
                      >
                        <img
                          src={p.src}
                          alt={p.title}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-red-500 uppercase">
                            Photo ♥
                          </span>
                          <p className="truncate text-xs font-semibold text-[#2D1219]">
                            {p.title}
                          </p>
                          <p className="text-[11px] text-[#7E4855]">
                            {formatTimestamp(p.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))}

                    {likedOnlyReels.map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50/30 p-2.5"
                      >
                        <img
                          src={r.poster}
                          alt={r.title}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-red-500 uppercase">
                            Reel ♥
                          </span>
                          <p className="truncate text-xs font-semibold text-[#2D1219]">
                            {r.title}
                          </p>
                          <p className="text-[11px] text-[#7E4855]">
                            {formatTimestamp(r.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Col: Journey Milestones & Explored Items */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-red-200/80 bg-white/95 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[#2D1219]">
                  Journey Milestones
                </h2>
                <Flower2 className="h-5 w-5 text-red-400" />
              </div>
              <div className="mt-4 space-y-3 text-xs">
                {[
                  {
                    label: "Opened Surprise Envelope",
                    value: formatTimestamp(activity.milestones.openedSurpriseAt),
                    done: Boolean(activity.milestones.openedSurpriseAt),
                  },
                  {
                    label: "Opened Pop-Up Bouquet 💐",
                    value: formatTimestamp(activity.milestones.bouquetOpenedAt),
                    done: Boolean(activity.milestones.bouquetOpenedAt),
                  },
                  {
                    label: "Happiness Notes Tapped",
                    value: `${activity.milestones.happinessNotesTapped || 0} times`,
                    done: (activity.milestones.happinessNotesTapped || 0) > 0,
                  },
                  {
                    label: "Opened Final Letter 💗",
                    value: formatTimestamp(
                      activity.milestones.openedFinalLetterAt
                    ),
                    done: Boolean(activity.milestones.openedFinalLetterAt),
                  },
                  {
                    label: "5-Tap Secret Heart Unlocked",
                    value: formatTimestamp(activity.milestones.unlockedSecretAt),
                    done: Boolean(activity.milestones.unlockedSecretAt),
                  },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-red-100 bg-red-50/30 px-3.5 py-2.5"
                  >
                    <span className="font-semibold text-[#2D1219]">
                      {m.label}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        m.done
                          ? "bg-red-500 text-white"
                          : "bg-white text-[#8C4E5B]"
                      }`}
                    >
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-red-200/80 bg-white/95 p-6 shadow-sm">
              <h2 className="font-display text-2xl font-semibold text-[#2D1219]">
                Envelopes & Cards Opened
              </h2>
              <div className="mt-4 space-y-2 text-xs">
                {activity.openedLetters.length === 0 &&
                activity.flippedReasons.length === 0 ? (
                  <p className="text-[#7E4855]">No letters or cards opened yet.</p>
                ) : (
                  <>
                    {activity.openedLetters.map((l) => (
                      <div
                        key={l.id}
                        className="flex items-center justify-between rounded-xl bg-red-50/50 px-3 py-2"
                      >
                        <span className="font-medium text-[#2D1219]">
                          💌 {l.title}
                        </span>
                        <span className="text-[10px] text-[#7E4855]">
                          {formatTimestamp(l.createdAt)}
                        </span>
                      </div>
                    ))}
                    {activity.flippedReasons.map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center justify-between rounded-xl bg-red-50/50 px-3 py-2"
                      >
                        <span className="font-medium text-[#2D1219]">
                          ♥ {r.title}
                        </span>
                        <span className="text-[10px] text-[#7E4855]">
                          {formatTimestamp(r.createdAt)}
                        </span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
