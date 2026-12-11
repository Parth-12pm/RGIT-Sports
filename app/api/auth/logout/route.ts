import { NextResponse } from "next/server";
import { sameOrigin } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/jwt";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
