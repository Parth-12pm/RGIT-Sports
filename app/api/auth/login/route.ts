import { NextResponse } from "next/server";
import { checkPassword, clientIp, limited, sameOrigin } from "@/lib/auth";
import { createToken, SESSION_COOKIE, SESSION_SECONDS } from "@/lib/jwt";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (limited(`login:${clientIp(req)}`, 5) || limited("login:all", 50))
    return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  if ((process.env.RGIT_ADMIN_PASSWORD ?? "").length < 10)
    return NextResponse.json({ error: "Server setup: set RGIT_ADMIN_PASSWORD (at least 10 characters) in your environment variables." }, { status: 500 });
  if ((process.env.RGIT_JWT_SECRET ?? "").length < 32)
    return NextResponse.json({ error: "Server setup: set RGIT_JWT_SECRET (at least 32 characters) in your environment variables." }, { status: 500 });
  const body = (await req.json().catch(() => null)) as { password?: unknown } | null;
  if (typeof body?.password !== "string" || !checkPassword(body.password))
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  const token = await createToken();
  if (!token) return NextResponse.json({ error: "RGIT_JWT_SECRET is missing or too short" }, { status: 500 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, { httpOnly: true, secure: new URL(req.url).protocol === "https:" || req.headers.get("x-forwarded-proto") === "https", sameSite: "strict", path: "/", maxAge: SESSION_SECONDS });
  return res;
}
