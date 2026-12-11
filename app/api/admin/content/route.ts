import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin, sameOrigin } from "@/lib/auth";
import { contentSchema } from "@/lib/schema";
import { saveContent } from "@/lib/store";

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = contentSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return NextResponse.json({ error: `${i?.path.join(" > ")}: ${i?.message}` }, { status: 400 });
  }
  try { await saveContent(parsed.data); }
  catch (e) { console.error(e); return NextResponse.json({ error: "Could not save. Check DATABASE_URL." }, { status: 500 }); }
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
