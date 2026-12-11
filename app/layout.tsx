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

export const dynamic = "force-dynamic";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000") };
export const viewport: Viewport = { themeColor: "#a8104f" };

const seenScript = "try{if(sessionStorage.getItem('rgit-splash'))document.documentElement.dataset.splash='seen'}catch(e){}";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { site } = await getContent();
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
        <ThemeProvider><Splash name={site.name} logo={site.logo} />{children}</ThemeProvider>
      </body>
    </html>
  );
}
