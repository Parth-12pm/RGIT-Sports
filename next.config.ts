import type { NextConfig } from "next";

const isTweakcnEnabled = process.env.NEXT_PUBLIC_TWEAKCN !== "0";

const config: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Content-Security-Policy",
            value: isTweakcnEnabled
              ? "frame-ancestors 'self' https://tweakcn.com;"
              : "frame-ancestors 'none';",
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default config;
