import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/yatra-one";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme";
import { Splash } from "@/components/sports/splash";
import { getContent } from "@/lib/store";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const dynamic = "force-dynamic";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export async function generateMetadata(): Promise<Metadata> {
  const { site, seo } = await getContent();
  return {
    metadataBase: new URL(siteUrl),
    applicationName: site.name,
    title: { default: seo.home.title, template: `%s | ${site.name}` },
    description: seo.home.description,
    keywords: ["RGIT", "Rajiv Gandhi Institute of Technology", "Mumbai", "college sports", "sports committee", "yoga", "Olympia", "Ranangan", "Impulse Marathon"],
    authors: [{ name: site.name }],
    creator: site.name,
    category: "sports",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", title: seo.home.title, description: seo.home.description, images: [site.ogImage || site.logo || "/logo.png"] },
    twitter: { card: "summary_large_image", title: seo.home.title, description: seo.home.description, images: [site.ogImage || site.logo || "/logo.png"] },
    formatDetection: { telephone: false, email: false, address: false },
  };
}
export const viewport: Viewport = { themeColor: "#a8104f" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { site } = await getContent();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* tweakcn live theme preview: lets you browse shadcn themes on the running site. Set NEXT_PUBLIC_TWEAKCN=0 to turn it off (do this for the final launch). */}
        {process.env.NEXT_PUBLIC_TWEAKCN !== "0" && <script async crossOrigin="anonymous" src="https://tweakcn.com/live-preview.min.js" />}
      </head>
      <body>
        <ThemeProvider><Splash name={site.name} logo={site.logo} />{children}</ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
