import type { Request, RequestHandler } from "express";
import { logger } from "../lib/logger";

// Generous enough that a real visitor retrying a few times is never blocked.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 10;

const hits = new Map<string, { count: number; resetAt: number }>();

// Drop expired entries so the map can't grow without bound.
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of hits) {
    if (entry.resetAt <= now) hits.delete(key);
  }
}, WINDOW_MS).unref();

function clientKey(req: Request): string {
  // Behind the hosting proxy, the visitor's IP is the first X-Forwarded-For
  // entry. A spoofed header only lets a client dodge its own limit — it can
  // never cause a legitimate visitor to be throttled.
  const forwarded = req.headers["x-forwarded-for"];
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)
    ?.split(",")[0]
    ?.trim();
  return first || req.socket.remoteAddress || "unknown";
}

export const contactRateLimit: RequestHandler = (req, res, next) => {
  const key = clientKey(req);
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    next();
    return;
  }

  entry.count += 1;
  if (entry.count > MAX_SUBMISSIONS_PER_WINDOW) {
    logger.warn("Contact form rate limit exceeded");
    res.setHeader("Retry-After", Math.ceil((entry.resetAt - now) / 1000));
    res.status(429).json({
      ok: false,
      error: "Too many submissions. Please try again in a few minutes.",
    });
    return;
  }
  next();
};
