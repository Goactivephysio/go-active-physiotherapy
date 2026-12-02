import "server-only";
import type { NextRequest } from "next/server";

// Fixed-window limiter. In-memory per server instance — adequate for a single clinic site;
// swap for Upstash/Redis if stricter cross-instance limits are needed.
const hits = new Map<string, { n: number; reset: number }>();

export function clientIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const e = hits.get(key);
  if (!e || e.reset < now) { hits.set(key, { n: 1, reset: now + windowMs }); return true; }
  e.n += 1;
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  return e.n <= limit;
}
