// Run: npm run check:env   (reads .env.local if present). Prints which variables are set. Never prints values.
import { readFileSync, existsSync } from "node:fs";
if (existsSync(".env.local")) for (const l of readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*([^#]*)/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim(); }
const need = [
  ["RGIT_ADMIN_PASSWORD", (v) => v.length >= 10, "at least 10 characters"],
  ["RGIT_JWT_SECRET", (v) => v.length >= 32, "at least 32 characters (openssl rand -base64 48)"],
  ["CLOUDINARY_CLOUD_NAME", (v) => v.length > 0, "from the Cloudinary dashboard"],
  ["CLOUDINARY_API_KEY", (v) => v.length > 0, "from the Cloudinary dashboard"],
  ["CLOUDINARY_API_SECRET", (v) => v.length > 0, "from the Cloudinary dashboard"],
  ["NEXT_PUBLIC_SITE_URL", (v) => /^https?:\/\//.test(v), "full URL, for example https://sports.example.com"],
];
let bad = 0;
for (const [k, ok, hint] of need) { const v = process.env[k] ?? ""; const good = ok(v); if (!good) bad++; console.log(`${good ? "OK     " : "MISSING"} ${k}${good ? "" : "  -> " + hint}`); }
console.log(`${process.env.DATABASE_URL ? "OK     " : "optional"} DATABASE_URL  (needed on serverless hosts; empty saves to ./data)`);
process.exit(bad ? 1 : 0);
