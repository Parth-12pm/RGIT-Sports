import { NextResponse } from "next/server";
import { clientIp, limited, sameOrigin } from "@/lib/auth";
import { messageSchema } from "@/lib/schema";
import { addMessage } from "@/lib/store";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (limited(`contact:${clientIp(req)}`, 5)) return NextResponse.json({ error: "Too many messages. Try later." }, { status: 429 });
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (body?.website) return NextResponse.json({ ok: true }); // honeypot
  const parsed = messageSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  try { await addMessage({ ...parsed.data, id: crypto.randomUUID(), at: new Date().toISOString() }); }
  catch (e) { console.error(e); return NextResponse.json({ error: "Could not send. Please try again." }, { status: 500 }); }
  return NextResponse.json({ ok: true });
}
