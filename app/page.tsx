import Link from "next/link";
import { Shell, Section, Divider, Photo, pageMetadata } from "@/components/site";
import { Card, Badge } from "@/components/ui/card";
import { InView, Tilt, TextReveal, Parallax, ScrollSpin } from "@/components/motion/primitives";
import { SwingingBalls } from "@/components/sports/swinging-balls";
import { ShuttleDrop } from "@/components/sports/shuttle-drop";
import { ChessGame } from "@/components/sports/chess-game";
import { CtaButton } from "@/components/sports/cta";
import { SportsShowcase } from "@/components/sports/showcase";
import { ArchScene } from "@/components/sports/arch-scene";
import { HeroDecor, HeroSunrise } from "@/components/sports/sunrise";
import { Lotus, Sneaker, Trophy, Whistle, Stopwatch, Pennant, iconList } from "@/components/sports/icons";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("home", "/");
const cardIcons = [Trophy, Whistle, Sneaker, Lotus];

export default async function Home() {
  const { home: h, about, activities, site, contact } = await getContent();
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "SportsOrganization", name: site.name, url: base, logo: site.logo.startsWith("/") ? base + site.logo : site.logo, parentOrganization: { "@type": "CollegeOrUniversity", name: site.college }, address: { "@type": "PostalAddress", streetAddress: contact.address, addressCountry: "IN" } },
    { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: base, inLanguage: "en-IN" },
  ];
  const seen = new Set<string>();
  const featured = activities.achievements.filter((a) => (seen.has(a.sport) ? false : !!seen.add(a.sport))).slice(0, 3);
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="jaali relative overflow-hidden">
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-10 2xl:max-w-7xl lg:grid-cols-[1fr_1.1fr] lg:pb-28 lg:pt-14">
          <HeroDecor />
          <div className="text-center lg:-ml-[11px] lg:text-left xl:-ml-[43px] 2xl:-ml-[75px]">
            <Badge className="bg-accent px-4 py-1 text-accent-foreground">{h.eyebrow}</Badge>
            <h1 className="mt-6 text-5xl leading-[1.1] sm:text-7xl">
              <TextReveal text={h.headline} className="block" />
              <TextReveal text={h.headlineAccent} className="block text-primary" />
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-xl leading-relaxed text-muted-foreground lg:mx-0">{h.intro}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
              <CtaButton {...h.primaryCta} />
              <CtaButton {...h.secondaryCta} variant="outline" />
            </div>
          </div>
          <Parallax distance={24} className="relative mx-auto w-full max-w-md lg:max-w-xl">
            {/* IMAGE SLOT: h.heroImage (admin > Landing > Hero image). Portrait 4:5. Empty means the painted arch scene shows. */}
            {h.heroImage
              ? <Photo src={h.heroImage} alt={site.name} className="arch-frame aspect-[4/5]" />
              : <HeroSunrise />}
          </Parallax>
        </div>
      </section>

      <div className="marquee-wrap overflow-hidden border-y-4 border-foreground bg-primary py-3 text-primary-foreground">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {[...h.marquee, ...h.marquee].map((t, i) => { const I = iconList[(i * 5) % iconList.length]!; return <li key={i} className="flex items-center whitespace-nowrap px-5 font-display text-2xl">{t}<I className="ml-9 size-9" style={{ ["--ink" as string]: "#2a1033" }} /></li>; })}
            </ul>
          ))}
        </div>
      </div>

      <InView className="mx-auto max-w-5xl px-4 pt-16">
        <div className="corners"><dl className="painted grid grid-cols-2 gap-px overflow-hidden rounded-2xl border-2 bg-border lg:grid-cols-4">
          {h.stats.map((s, i) => <div key={i} className="bg-card px-4 py-7 text-center"><dt className="font-display text-3xl text-primary">{s.value}</dt><dd className="mt-1 text-muted-foreground">{s.label}</dd></div>)}
        </dl></div>
      </InView>

      <Section eyebrow="ON THE FIELD" title="Sports we play" motif={5}>
        <SportsShowcase />
      </Section>

      <Section eyebrow={h.flagship.eyebrow} title={h.flagship.title} motif={0}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {h.highlights.map((c, i) => {
            const I = cardIcons[i % cardIcons.length]!;
            return (
              <InView key={i} delay={i * 0.08}>
                <Tilt><Card className="flex h-full flex-col p-7">
                  <span className="flex size-20 items-center justify-center rounded-full bg-muted"><I className="size-14" /></span>
                  <h3 className="mt-5 text-2xl text-secondary">{c.title}</h3>
                  <p className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border-2 border-primary/40 bg-primary/10 px-3 py-0.5 text-sm font-bold text-primary"><Stopwatch className="size-4" />{c.when}</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{c.text}</p>
                </Card></Tilt>
              </InView>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">Months are when these events usually happen. Exact dates are put up in the notices below.</p>
      </Section>

      <Divider i={0} />

      <Section eyebrow="NOTICES" title={h.notices.title} motif={1}>
        <ul className="mx-auto grid max-w-4xl gap-3">
          {h.notices.items.map((n, i) => (
            <InView key={i} delay={i * 0.06}>
              <li><Link href={n.href || "/contact"} className="painted flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border-2 bg-card px-5 py-4 transition-transform hover:-translate-y-0.5">
                <Pennant className="size-8 shrink-0" />
                <Badge className="bg-secondary text-secondary-foreground">{n.tag}</Badge>
                <span className="min-w-0 flex-1 font-semibold">{n.text}</span>
                <span className="text-sm font-bold text-primary">{n.date}</span>
              </Link></li>
            </InView>
          ))}
        </ul>
      </Section>

      <Divider i={1} />

      <Section eyebrow={h.games.eyebrow} title={h.games.title} motif={2}>
        <div className="space-y-10">
          <Card className="px-4 pb-4"><SwingingBalls /></Card>

          <InView>
            <Card className="grid items-center gap-8 p-7 md:grid-cols-[1fr_1.4fr] md:p-10">
              <div><Badge className="bg-accent text-accent-foreground">Badminton</Badge><h3 className="mt-4 text-3xl">{h.badminton.title}</h3><p className="mt-3 text-lg text-muted-foreground">{h.badminton.text}</p></div>
              <ShuttleDrop />
            </Card>
          </InView>

          <InView>
            <Card className="grid items-center gap-8 p-7 md:grid-cols-[1.4fr_1fr] md:p-10">
              <div className="order-2 md:order-1"><ChessGame /></div>
              <div className="order-1 md:order-2"><Badge className="bg-secondary text-secondary-foreground">Chess</Badge><h3 className="mt-4 text-3xl">{h.chess.title}</h3><p className="mt-3 text-lg text-muted-foreground">{h.chess.text}</p></div>
            </Card>
          </InView>
        </div>
      </Section>

      <Divider i={2} />

      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-12 px-4 sm:mt-28 lg:grid-cols-2">
        <InView><ArchScene scene="yoga" className="max-w-sm" /></InView>
        <InView delay={0.1}>
          <Badge className="bg-secondary px-4 py-1 text-secondary-foreground">Yoga at RGIT</Badge>
          <h2 className="mt-5 text-4xl sm:text-5xl">{about.yogaTitle}</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{about.yogaText}</p>
          <div className="mt-8"><CtaButton href="/about" label="Know more" variant="outline" /></div>
        </InView>
      </section>

      <Divider i={3} />

      <Section eyebrow={h.wins.eyebrow} title={h.wins.title} motif={3}>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((a, i) => (
            <InView key={i} delay={i * 0.08}><Card className="h-full p-7">
              {/* IMAGE SLOT: achievement photo (admin > Activities > Achievements > image), 16:9 team photo or trophy photo */}
              <Photo src={a.image} alt={a.title} slot={`${a.title}: team or trophy photo, 16:9`} className="mb-5 h-44 rounded-lg" />
              <Badge>{a.sport} · {a.year}</Badge><h3 className="mt-4 text-xl">{a.title}</h3><p className="mt-2 text-muted-foreground">{a.players}</p>
            </Card></InView>
          ))}
        </div>
        <p className="mt-10 text-center"><Link href="/activities" className="font-bold text-primary underline underline-offset-4">See all events and results</Link></p>
      </Section>

      {activities.gallery.length > 0 && (
        <Section eyebrow="Gallery" title="Photos" motif={4}>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{activities.gallery.slice(0, 8).map((g, i) => <Photo key={i} src={g.image} alt={g.caption} slot={g.caption || "Event photo, 3:4 portrait"} className="arch aspect-[3/4]" />)}</div>
        </Section>
      )}

      <Divider i={4} />

      <Section eyebrow="CONTACT" title={h.leads.title} motif={5}>
        <p className="-mt-6 mb-10 text-center text-lg text-muted-foreground">{h.leads.intro}</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {h.leads.people.map((p, i) => (
            <InView key={i} delay={i * 0.06}><Card className="h-full p-6 text-center">
              {/* IMAGE SLOT (optional): lead photo. Leads reuse the Team page photos, so no upload is needed here. */}
              <p className="font-display text-2xl text-primary">{p.name}</p>
              <p className="mt-1 font-semibold text-secondary">{p.role}</p>
              <p className="mt-3 break-words text-muted-foreground">{p.contact}</p>
            </Card></InView>
          ))}
        </div>
      </Section>

      <section className="mx-auto mt-24 max-w-5xl px-4 sm:mt-32">
        <div className="painted relative overflow-hidden rounded-3xl bg-secondary text-secondary-foreground">
          <div className="bunting relative" />
          <div className="relative px-6 py-14 text-center">
            <h2 className="text-3xl sm:text-5xl">{h.closingTitle}</h2><p className="mx-auto mt-4 max-w-xl text-lg">{h.closingText}</p>
            <div className="mt-8"><CtaButton {...h.closingCta} variant="accent" /></div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
