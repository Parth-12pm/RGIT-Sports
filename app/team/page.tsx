import { PageJsonLd, Shell, PageHero, Photo, pageMetadata } from "@/components/site";
import { Card } from "@/components/ui/card";
import { InView, Tilt } from "@/components/motion/primitives";
import { Avatar } from "@/components/sports/characters";
import { Portrait } from "@/components/sports/portrait";
import { DarbarFrame, themeFor } from "@/components/sports/darbar";
import { PatternBand, type Band } from "@/components/sports/ornaments";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("team", "/team");

const levelBands: Band[] = ["paisley", "lotus", "arches", "jaali", "zigzag"];

export default async function Team() {
  const { team } = await getContent();
  return (
    <Shell>
      <PageJsonLd type="CollectionPage" path="/team" name={team.title} />
      <PageHero title={team.title} intro={team.intro} band={4} />
      <nav aria-label="Jump to a level" className="sticky top-[83px] z-30 border-b bg-background/95 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2">
          {team.levels.map((l, i) => <li key={i} className="shrink-0"><a href={`#level-${i}`} className="block rounded-full px-4 py-1.5 text-sm font-semibold hover:bg-muted">{l.name}</a></li>)}
        </ul>
      </nav>
      {team.levels.map((level, li) => (
        <section key={li} id={`level-${li}`} className="scroll-mt-36 pt-14">
          <PatternBand variant={levelBands[li % levelBands.length]!} reverse={li % 2 === 1} className="mb-12" />
          <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-10 text-center text-3xl sm:text-4xl" style={{ color: themeFor(li).a }}><span className="inline-block max-w-full rounded-3xl px-6 py-1.5 leading-tight ring-4 ring-offset-4 ring-offset-background" style={{ background: themeFor(li).soft, ["--tw-ring-color" as string]: themeFor(li).b }}>{level.name}</span></h2>
          {level.layout === "cards" ? (
            <ul className="flex flex-wrap justify-center gap-5">
              {level.roles.flatMap((r, ri) => r.members.map((p, pi) => (
                <li key={`${ri}-${pi}`} className="w-[calc(50%-0.625rem)] sm:w-56">
                  <InView className="h-full"><Tilt><figure className="text-center">
                    {/* IMAGE SLOT: member photo, 4:5 portrait, head and shoulders (admin > Team). Without one, the illustrated avatar shows. */}
                    <DarbarFrame theme={li}>
                      {p.photo ? <Portrait src={p.photo} alt={`${p.name}, ${r.title}`} /> : <Avatar name={p.name} gender={p.gender} shape="fill" />}
                    </DarbarFrame>
                    <figcaption className="mt-3">
                      <h3 className="text-lg leading-tight">{p.name}</h3>
                      <p className="font-semibold leading-tight" style={{ color: themeFor(li).a }}>{r.title}</p>
                      <p className="text-sm text-muted-foreground">{p.branch}</p>
                    </figcaption>
                  </figure></Tilt></InView>
                </li>
              )))}
            </ul>
          ) : (
            <div className="space-y-6">
              {level.roles.map((r, ri) => (
                <details key={ri} open={r.members.length < 12} className="corners rounded-[var(--radius)] border-2 bg-card p-4">
                  <summary className="cursor-pointer font-display text-xl">{r.title} <span className="font-sans text-sm text-muted-foreground">({r.members.length})</span></summary>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {r.members.map((p, pi) => (
                      <li key={pi} className="flex items-center gap-3">
                        {p.photo ? <Photo src={p.photo} alt={p.name} position="top" className="size-12 shrink-0 rounded-full" /> : <Avatar name={p.name} gender={p.gender} className="size-12 shrink-0" />}
                        <span><span className="block font-semibold leading-tight">{p.name}</span><span className="text-sm text-muted-foreground">{p.branch}</span></span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}
          </div>
        </section>
      ))}
    </Shell>
  );
}
