import { NextResponse } from "next/server";
import { clientIp, limited, sameOrigin } from "@/lib/auth";
import { registrationSchema } from "@/lib/schema";
import { addRegistration } from "@/lib/store";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (limited(`register:${clientIp(req)}`, 8)) return NextResponse.json({ error: "Too many registrations. Try later." }, { status: 429 });
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (body?.website) return NextResponse.json({ ok: true }); // honeypot
  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  try { await addRegistration({ ...parsed.data, id: crypto.randomUUID(), at: new Date().toISOString() }); }
  catch (e) { console.error(e); return NextResponse.json({ error: "Could not register. Please try again." }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}
