import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { SESSION_COOKIE, verifyToken } from "./jwt";

export function checkPassword(input: string) {
  const expected = process.env.RGIT_ADMIN_PASSWORD;
  if (!expected || expected.length < 10) return false;
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(input), h(expected));
}
export async function isAdmin() {
  return verifyToken((await cookies()).get(SESSION_COOKIE)?.value);
}
/** Rejects cross-site writes. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}
const hits = new Map<string, { n: number; reset: number }>();
/** Per-server-instance limiter. */
export function limited(key: string, max: number, ms = 15 * 60_000) {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || h.reset < now) { hits.set(key, { n: 1, reset: now + ms }); return false; }
  return ++h.n > max;
}
export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
