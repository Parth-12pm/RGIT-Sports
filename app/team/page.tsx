import { Shell, PageHero, Photo, pageMetadata } from "@/components/site";
import { Card } from "@/components/ui/card";
import { InView, Tilt } from "@/components/motion/primitives";
import { Avatar } from "@/components/sports/characters";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("team", "/team");

export default async function Team() {
  const { team } = await getContent();
  return (
    <Shell>
      <PageHero title={team.title} intro={team.intro} band={4} />
      <nav aria-label="Jump to a level" className="sticky top-[83px] z-30 border-b bg-background/95 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2">
          {team.levels.map((l, i) => <li key={i} className="shrink-0"><a href={`#level-${i}`} className="block rounded-full px-4 py-1.5 text-sm font-semibold hover:bg-muted">{l.name}</a></li>)}
        </ul>
      </nav>
      {team.levels.map((level, li) => (
        <section key={li} id={`level-${li}`} className="mx-auto max-w-6xl scroll-mt-36 px-4 pt-16">
          {li > 0 && <div aria-hidden className="mx-auto mb-8 h-12 w-1 rounded bg-accent" />}
          <h2 className="mb-8 text-center text-3xl text-primary sm:text-4xl">{level.name}</h2>
          {level.layout === "cards" ? (
            <ul className="flex flex-wrap justify-center gap-5">
              {level.roles.flatMap((r, ri) => r.members.map((p, pi) => (
                <li key={`${ri}-${pi}`} className="w-[calc(50%-0.625rem)] sm:w-52">
                  <InView className="h-full"><Tilt><Card className="arch painted h-full p-3 pb-5 text-center">
                    {p.photo ? <Photo src={p.photo} alt={`${p.name}, ${r.title}`} className="arch aspect-[4/5]" /> : <Avatar name={p.name} shape="arch" />}
                    <h3 className="mt-3 text-lg">{p.name}</h3>
                    <p className="font-semibold leading-tight text-primary">{r.title}</p>
                    <p className="text-sm text-muted-foreground">{p.branch}</p>
                  </Card></Tilt></InView>
                </li>
              )))}
            </ul>
          ) : (
            <div className="space-y-6">
              {level.roles.map((r, ri) => (
                <details key={ri} open={r.members.length < 12} className="rounded-[var(--radius)] border-2 bg-card p-4">
                  <summary className="cursor-pointer font-display text-xl">{r.title} <span className="font-sans text-sm text-muted-foreground">({r.members.length})</span></summary>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {r.members.map((p, pi) => (
                      <li key={pi} className="flex items-center gap-3">
                        {p.photo ? <Photo src={p.photo} alt={p.name} className="size-12 shrink-0 rounded-full" /> : <Avatar name={p.name} className="size-12 shrink-0" />}
                        <span><span className="block font-semibold leading-tight">{p.name}</span><span className="text-sm text-muted-foreground">{p.branch}</span></span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}
        </section>
      ))}
    </Shell>
  );
}
