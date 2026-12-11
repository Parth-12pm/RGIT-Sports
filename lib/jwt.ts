import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "rgit_session";
export const SESSION_SECONDS = 60 * 60 * 4;
function secret() {
  const s = process.env.RGIT_JWT_SECRET;
  return s && s.length >= 32 ? new TextEncoder().encode(s) : null;
}
export async function createToken() {
  const key = secret();
  if (!key) return null;
  return new SignJWT({ role: "admin" }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${SESSION_SECONDS}s`).sign(key);
}
export async function verifyToken(token?: string) {
  const key = secret();
  if (!key || !token) return false;
  try { return (await jwtVerify(token, key, { algorithms: ["HS256"] })).payload.role === "admin"; }
  catch { return false; }
}
