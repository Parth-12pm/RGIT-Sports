import type { NextConfig } from "next";

/* tweakcn shows your site inside a frame while you pick a theme. Browsers refuse that when X-Frame-Options is DENY, which is what made tweakcn say "unsupported site".
   So framing is allowed for tweakcn only while NEXT_PUBLIC_TWEAKCN is not "0". Set it to 0 for the final launch and the site can not be framed by anyone. */
const tweakcn = process.env.NEXT_PUBLIC_TWEAKCN !== "0";
const framing = tweakcn
  ? { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://tweakcn.com https://*.tweakcn.com" }
  : { key: "X-Frame-Options", value: "DENY" };

const config: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }] },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      framing,
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
};
export default config;
