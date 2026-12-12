import { PageJsonLd, Shell, PageHero, Section, Divider, Photo, pageMetadata } from "@/components/site";
import { Card, Badge } from "@/components/ui/card";
import { InView, Tilt } from "@/components/motion/primitives";
import { Yogi } from "@/components/sports/icons";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("about", "/about");

export default async function About() {
  const { about: a } = await getContent();
  const grid = (items: { title: string; text: string }[], cols: string) => (
    <div className={`grid gap-5 ${cols}`}>{items.map((c, i) => <InView key={i} delay={i * 0.08}><Tilt><Card className="h-full"><h3 className="text-2xl text-secondary">{c.title}</h3><p className="mt-2">{c.text}</p></Card></Tilt></InView>)}</div>
  );
  return (
    <Shell>
      <PageJsonLd type="AboutPage" path="/about" name={a.title} />
      <PageHero title={a.title} intro={a.intro} band={1} />
      {/* IMAGE SLOT: a.image (admin > About > Image). Wide 16:9 photo of the campus ground or the committee. */}
      <Photo src={a.image} alt={a.title} slot="Wide photo of the RGIT ground or the committee, 16:9" className="painted mx-auto mt-10 h-80 max-w-4xl rounded-2xl" />
      <Section title="Where we practise" motif={0}>{grid(a.facilities, "md:grid-cols-2")}</Section>
      <Section title="How the institute helps" motif={1}>{grid(a.support, "md:grid-cols-3")}</Section>
      <Section title="Sports we play" motif={2}><ul className="flex flex-wrap justify-center gap-3">{a.sports.map((s, i) => <li key={i}><Badge className="border-2 px-4 py-1.5 text-base">{s}</Badge></li>)}</ul></Section>
      <Divider i={3} />
      <section className="mx-auto max-w-3xl px-4 pt-16 text-center"><Card className="arch pt-12"><Yogi className="mx-auto size-20" /><h2 className="mt-3 text-3xl">{a.yogaTitle}</h2><p className="mt-3 text-lg">{a.yogaText}</p></Card></section>
    </Shell>
  );
}
