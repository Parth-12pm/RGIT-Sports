import Link from "next/link";
import { Photo } from "./photo";
import type { ReactNode } from "react";
import type { Content } from "@/lib/schema";
import { getContent } from "@/lib/store";
import { Header } from "./header";
import { SectionTitle } from "./motion/primitives";
import { ScrollBall } from "./sports/scroll-ball";
import { DarbarDefs } from "./sports/darbar";
import { IconBand } from "./sports/mandala";
import { MiniFlower } from "./sports/flowers";
import { CalmToggle } from "./sports/calm";
import { BlobRow, Kolam, PatternBand, Rail, StarRangoli, type Band } from "./sports/ornaments";

export async function Shell({ children }: { children: ReactNode }) {
  const { site, contact } = await getContent();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-accent focus:p-3 focus:text-accent-foreground">Skip to content</a>
      <div aria-hidden className="truck-band relative z-[6]" />
      <Header name={site.name} logo={site.logo} nav={site.nav} />
      <DarbarDefs />
      <div className="hidden xl:block" aria-hidden><Rail side="left" /><Rail side="right" /></div>
      <main id="main">{children}</main>
      <ScrollBall />
      <div className="relative z-10 mt-24 border-y-4 border-foreground bg-secondary py-4"><IconBand /></div>
      <footer className="relative z-10 bg-card">
        <div className="bunting" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 2xl:max-w-7xl"><MiniFlower tone={1} className="-top-2 right-3 w-16 sm:right-[4%] sm:w-20" /><MiniFlower tone={3} className="bottom-2 left-2 hidden w-14 sm:block lg:left-[3%]" spin={1.3} />
          <div><p className="font-display text-2xl text-primary">{site.name}</p><p className="mt-2 text-muted-foreground">{site.footerNote}</p></div>
          <nav aria-label="Footer" className="flex flex-col gap-1">{site.footerLinks.map((l, i) => <Link key={i} href={l.href || "#"} className="hover:underline">{l.label}</Link>)}</nav>
          <address className="not-italic text-muted-foreground">
            {site.college}<br />{contact.address}<br />
            <span className="mt-2 block">Email: {contact.email}</span>
            <span className="block">Instagram: {contact.instagram}</span>
            <span className="block">Gymkhana: {contact.gymkhana}</span>
          </address>
        </div>
        <div className="pb-3 text-center"><CalmToggle /></div>
        <p className="pb-4 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} {site.name} · <Link href="/login" className="underline">Admin</Link></p>
        <div className="checker h-4" />
      </footer>
    </>
  );
}
const bands: Band[] = ["paisley", "lotus", "jaali", "arches", "zigzag"];
/** Pattern divider between sections. Pass an index to vary the motif down the page. */
export const Divider = ({ i = 0 }: { i?: number }) => (
  <div className="mt-20 sm:mt-28"><PatternBand variant={bands[i % bands.length]!} reverse={i % 2 === 1} /><BlobRow seed={i + 1} className="mt-2" /></div>
);

export function PageHero({ title, intro, band = 0 }: { title: string; intro: string; band?: number }) {
  return (
    <>
      <section className="jaali relative overflow-hidden px-4 py-16 text-center sm:py-20">
        <StarRangoli className="pointer-events-none absolute left-6 top-1/2 hidden size-48 -translate-y-1/2 lg:block xl:left-16 xl:size-56" />
        <Kolam className="pointer-events-none absolute right-6 top-1/2 hidden size-48 -translate-y-1/2 lg:block xl:right-16 xl:size-56" />
        <MiniFlower tone={band} className="left-3 top-4 w-14 sm:left-[6%] sm:w-20 lg:hidden" />
        <MiniFlower tone={band + 2} spin={1.2} className="bottom-4 right-3 w-14 sm:right-[6%] sm:w-20 lg:hidden" />
        <div className="relative mx-auto max-w-xl lg:max-w-2xl">
          <h1 className="text-4xl text-primary sm:text-6xl">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground sm:text-xl">{intro}</p>
        </div>
      </section>
      <PatternBand variant={bands[band % bands.length]!} />
    </>
  );
}
export const Section = ({ title, eyebrow, motif = 0, children }: { title: string; eyebrow?: string; motif?: number; children: ReactNode }) => (
  <section className="relative mx-auto max-w-6xl px-4 pt-20 sm:pt-28 2xl:max-w-7xl">
    <MiniFlower tone={motif} spin={1 + (motif % 3) * 0.2} className={motif % 2 ? "right-3 top-6 w-16 sm:right-[2%] sm:top-12 sm:w-28 lg:w-32" : "left-3 top-6 w-16 sm:left-[2%] sm:top-12 sm:w-28 lg:w-32"} />
    <MiniFlower tone={motif + 2} spin={1.4} className={motif % 2 ? "bottom-2 left-[1%] hidden w-24 md:block" : "bottom-2 right-[1%] hidden w-24 md:block"} />
    <MiniFlower tone={motif + 1} spin={0.9} className={motif % 2 ? "left-[1%] top-1/2 hidden w-20 xl:block" : "right-[1%] top-1/2 hidden w-20 xl:block"} />
    <SectionTitle eyebrow={eyebrow} motif={motif}>{title}</SectionTitle>{children}
  </section>
);
export { Photo };

export async function pageMetadata(key: keyof Content["seo"], path: string) {
  const { seo, site } = await getContent();
  const { title, description } = seo[key];
  const image = site.ogImage || site.logo || "/logo.png";
  const full = key === "home" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full }, description, alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, locale: "en_IN", type: "website" as const, images: [image] },
    twitter: { card: "summary_large_image" as const, title: full, description, images: [image] },
  };
}

/** Structured data for a page: the page itself plus its breadcrumb trail. */
export async function PageJsonLd({ type, path, name }: { type: "AboutPage" | "CollectionPage" | "ContactPage" | "WebPage"; path: string; name: string }) {
  const { site, seo } = await getContent();
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const key = (path.slice(1) || "home") as keyof Content["seo"];
  const data = [
    { "@context": "https://schema.org", "@type": type, name, url: base + path, description: seo[key]?.description, isPartOf: { "@type": "WebSite", name: site.name, url: base }, inLanguage: "en-IN" },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: base }, { "@type": "ListItem", position: 2, name, item: base + path }] },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
