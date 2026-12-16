import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const DB_FILE = path.resolve(process.cwd(), "database", "db.json");

const DEFAULT_DB = {
  likedPhotos: [],
  likedReels: [],
  openedLetters: [],
  flippedReasons: [],
  reactions: [],
  replies: [],
  deletedReplyIds: [],
  milestones: {
    openedSurpriseAt: null,
    bouquetOpenedAt: null,
    playlistUnlockedAt: null,
    unlockedSecretAt: null,
    openedFinalLetterAt: null,
    happinessNotesTapped: 0,
  },
};

function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) return structuredClone(DEFAULT_DB);
    const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    return {
      ...structuredClone(DEFAULT_DB),
      ...parsed,
      deletedReplyIds: Array.isArray(parsed.deletedReplyIds)
        ? parsed.deletedReplyIds
        : [],
      milestones: {
        ...DEFAULT_DB.milestones,
        ...(parsed.milestones || {}),
      },
    };
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

function writeDb(data) {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
}

function mergeUniqueById(primary = [], secondary = [], excludedIds = new Set()) {
  const map = new Map();
  for (const item of [...primary, ...secondary]) {
    if (!item || !item.id || excludedIds.has(item.id)) continue;
    const prev = map.get(item.id);
    if (!prev) {
      map.set(item.id, item);
    } else {
      const prevStamp = String(prev.updatedAt || prev.createdAt || "");
      const nextStamp = String(item.updatedAt || item.createdAt || "");
      if (nextStamp > prevStamp) {
        map.set(item.id, item);
      }
    }
  }
  return Array.from(map.values()).sort((a, b) =>
    String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
  );
}

function attachDbMiddleware(middlewares) {
  middlewares.use("/api/activity", (req, res, next) => {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "no-store");

    if (req.method === "GET") {
      const db = readDb();
      res.statusCode = 200;
      res.end(JSON.stringify({ mode: "local-disk", data: db }));
      return;
    }

    if (req.method === "POST") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });
      req.on("end", () => {
        try {
          const incoming = JSON.parse(body || "{}");
          const current = readDb();

          // Explicit note edit
          if (incoming.action === "update_reply" && incoming.id) {
            const updatedReplies = current.replies.map((r) =>
              r.id === incoming.id
                ? {
                    ...r,
                    message: incoming.message ?? r.message,
                    mood: incoming.mood ?? r.mood,
                    author: incoming.author ?? r.author,
                    updatedAt: incoming.updatedAt || new Date().toISOString(),
                  }
                : r
            );
            const next = { ...current, replies: updatedReplies };
            writeDb(next);
            res.statusCode = 200;
            res.end(JSON.stringify({ mode: "local-disk", data: next }));
            return;
          }

          // Explicit note delete
          if (incoming.action === "delete_reply" && incoming.id) {
            const deletedSet = new Set([
              ...(current.deletedReplyIds || []),
              incoming.id,
            ]);
            const next = {
              ...current,
              deletedReplyIds: Array.from(deletedSet),
              replies: current.replies.filter((r) => r.id !== incoming.id),
            };
            writeDb(next);
            res.statusCode = 200;
            res.end(JSON.stringify({ mode: "local-disk", data: next }));
            return;
          }

          const deletedSet = new Set([
            ...(current.deletedReplyIds || []),
            ...(Array.isArray(incoming.deletedReplyIds)
              ? incoming.deletedReplyIds
              : []),
          ]);

          const merged = {
            likedPhotos: Array.isArray(incoming.likedPhotos)
              ? incoming.likedPhotos
              : current.likedPhotos,
            likedReels: Array.isArray(incoming.likedReels)
              ? incoming.likedReels
              : current.likedReels,
            openedLetters: mergeUniqueById(
              incoming.openedLetters,
              current.openedLetters
            ),
            flippedReasons: mergeUniqueById(
              incoming.flippedReasons,
              current.flippedReasons
            ),
            reactions: mergeUniqueById(incoming.reactions, current.reactions),
            replies: mergeUniqueById(
              incoming.replies,
              current.replies,
              deletedSet
            ),
            deletedReplyIds: Array.from(deletedSet),
            milestones: {
              openedSurpriseAt:
                current.milestones.openedSurpriseAt ||
                incoming?.milestones?.openedSurpriseAt ||
                null,
              bouquetOpenedAt:
                current.milestones.bouquetOpenedAt ||
                incoming?.milestones?.bouquetOpenedAt ||
                null,
              playlistUnlockedAt:
                current.milestones.playlistUnlockedAt ||
                incoming?.milestones?.playlistUnlockedAt ||
                null,
              unlockedSecretAt:
                current.milestones.unlockedSecretAt ||
                incoming?.milestones?.unlockedSecretAt ||
                null,
              openedFinalLetterAt:
                current.milestones.openedFinalLetterAt ||
                incoming?.milestones?.openedFinalLetterAt ||
                null,
              happinessNotesTapped: Math.max(
                current.milestones.happinessNotesTapped || 0,
                incoming?.milestones?.happinessNotesTapped || 0
              ),
            },
          };

          writeDb(merged);
          res.statusCode = 200;
          res.end(JSON.stringify({ mode: "local-disk", data: merged }));
        } catch {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: "Invalid payload" }));
        }
      });
      return;
    }

    next();
  });
}

function birthdayDbPlugin() {
  return {
    name: "birthday-persistent-db",
    configureServer(server) {
      attachDbMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachDbMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), birthdayDbPlugin()],
});
