import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const now = new Date();
  const pages: [string, MetadataRoute.Sitemap[number]["changeFrequency"], number][] = [["", "weekly", 1], ["/register", "monthly", 0.9], ["/activities", "weekly", 0.9], ["/gallery", "weekly", 0.7], ["/team", "monthly", 0.8], ["/about", "monthly", 0.7], ["/contact", "yearly", 0.6]];
  return pages.map(([p, changeFrequency, priority]) => ({ url: `${base}${p}`, lastModified: now, changeFrequency, priority }));
}
