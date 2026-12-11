import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "@/lib/auth";

/** Returns a short-lived signature; the API secret never reaches the browser. */
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: apiSecret } = process.env;
  if (!cloud || !apiKey || !apiSecret) return NextResponse.json({ error: "Cloudinary variables are not set" }, { status: 500 });
  const params = { allowed_formats: "jpg,jpeg,png,webp", folder: "rgit-sports", timestamp: String(Math.floor(Date.now() / 1000)) };
  const toSign = Object.entries(params).map(([k, v]) => `${k}=${v}`).join("&");
  const signature = createHash("sha1").update(toSign + apiSecret).digest("hex");
  return NextResponse.json({ url: `https://api.cloudinary.com/v1_1/${cloud}/image/upload`, fields: { ...params, api_key: apiKey, signature } });
}
