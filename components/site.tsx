import Link from "next/link";
import { Photo } from "./photo";
import type { ReactNode } from "react";
import type { Content } from "@/lib/schema";
import { getContent } from "@/lib/store";
import { Header } from "./header";
import { SectionTitle } from "./motion/primitives";
import { ScrollBall } from "./sports/scroll-ball";
import { IconBand } from "./sports/mandala";
import { Kolam, PatternBand, Rail, StarRangoli, type Band } from "./sports/ornaments";

export async function Shell({ children }: { children: ReactNode }) {
  const { site, contact } = await getContent();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-accent focus:p-3 focus:text-accent-foreground">Skip to content</a>
      <Header name={site.name} logo={site.logo} nav={site.nav} />
      <div className="relative">
        <div className="hidden xl:block" aria-hidden><Rail side="left" /><Rail side="right" /></div>
        <main id="main" className="relative">{children}</main>
      </div>
      <ScrollBall />
      <div className="mt-24 border-y-4 border-foreground bg-secondary py-4"><IconBand /></div>
      <footer className="bg-card">
        <div className="bunting" />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
          <div><p className="font-display text-2xl text-primary">{site.name}</p><p className="mt-2 text-muted-foreground">{site.footerNote}</p></div>
          <nav aria-label="Footer" className="flex flex-col gap-1">{site.footerLinks.map((l, i) => <Link key={i} href={l.href || "#"} className="hover:underline">{l.label}</Link>)}</nav>
          <address className="not-italic text-muted-foreground">
            {site.college}<br />{contact.address}<br />
            <span className="mt-2 block">Email: {contact.email}</span>
            <span className="block">Instagram: {contact.instagram}</span>
            <span className="block">Gymkhana: {contact.gymkhana}</span>
          </address>
        </div>
        <p className="pb-4 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} {site.name} · <Link href="/login" className="underline">Admin</Link></p>
        <div className="checker h-4" />
      </footer>
    </>
  );
}
const bands: Band[] = ["paisley", "lotus", "jaali", "arches", "zigzag"];
/** Pattern divider between sections. Pass an index to vary the motif down the page. */
export const Divider = ({ i = 0 }: { i?: number }) => <PatternBand variant={bands[i % bands.length]!} reverse={i % 2 === 1} className="mt-24 sm:mt-32" />;

export function PageHero({ title, intro, band = 0 }: { title: string; intro: string; band?: number }) {
  return (
    <>
      <section className="jaali relative overflow-hidden px-4 py-16 text-center sm:py-20">
        <StarRangoli className="pointer-events-none absolute -left-24 top-1/2 hidden size-72 -translate-y-1/2 opacity-80 md:block" />
        <Kolam className="pointer-events-none absolute -right-24 top-1/2 hidden size-72 -translate-y-1/2 opacity-80 md:block" />
        <div className="relative mx-auto max-w-2xl">
          <h1 className="text-4xl text-primary sm:text-6xl">{title}</h1>
          <p className="mt-4 text-lg text-muted-foreground sm:text-xl">{intro}</p>
        </div>
      </section>
      <PatternBand variant={bands[band % bands.length]!} />
    </>
  );
}
export const Section = ({ title, eyebrow, motif = 0, children }: { title: string; eyebrow?: string; motif?: number; children: ReactNode }) => (
  <section className="relative mx-auto max-w-6xl px-4 pt-20 sm:pt-28"><SectionTitle eyebrow={eyebrow} motif={motif}>{title}</SectionTitle>{children}</section>
);
export { Photo };

export async function pageMetadata(key: keyof Content["seo"], path: string) {
  const { seo, site } = await getContent();
  const { title, description } = seo[key];
  const images = site.ogImage ? [site.ogImage] : undefined;
  return { title: { absolute: key === "home" ? title : `${title} | ${site.name}` }, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_IN", type: "website" as const, images } };
}
