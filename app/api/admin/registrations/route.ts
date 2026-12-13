import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "@/lib/auth";
import { deleteRegistration } from "@/lib/store";

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deleteRegistration(id);
  return NextResponse.json({ ok: true });
}
