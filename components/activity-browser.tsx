"use client";
import { useState } from "react";
import type { Content } from "@/lib/schema";
import { Card, Badge } from "./ui/card";
import { Photo } from "./photo";

type A = Content["activities"];
const select = "w-full min-w-0 max-w-full truncate rounded-full border-2 border-input bg-card px-4 py-2 font-semibold sm:w-auto sm:max-w-[16rem]";
const unique = (v: string[]) => [...new Set(v.filter(Boolean))].sort();

export function ActivityBrowser({ events, achievements }: Pick<A, "events" | "achievements">) {
  const [year, setYear] = useState(""), [type, setType] = useState(""), [sport, setSport] = useState("");
  const ev = events.filter((e) => (!year || e.year === year) && (!type || e.type === type) && (!sport || e.sports.toLowerCase().includes(sport.toLowerCase())));
  const won = achievements.filter((a) => (!year || a.year === year) && (!sport || a.sport === sport));
  const filter = (label: string, value: string, set: (v: string) => void, options: string[]) => (
    <label className="block min-w-0 max-w-full"><span className="sr-only">{label}</span><select className={select} value={value} onChange={(e) => set(e.target.value)}><option value="">All {label}</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>
  );
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <div className="grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
        {filter("years", year, setYear, unique([...events, ...achievements].map((x) => x.year)).reverse())}
        {filter("sports", sport, setSport, unique(achievements.map((a) => a.sport)))}
        {filter("event types", type, setType, unique(events.map((e) => e.type)))}
      </div>
      <h2 className="mb-6 mt-12 text-3xl">Events</h2>
      {ev.length === 0 && <p className="text-muted-foreground">No events match these filters.</p>}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ev.map((e, i) => <Card key={`${e.name}-${i}`}>{/* IMAGE SLOT: event photo, 16:9 (admin > Activities > Events > image) */}<Photo src={e.image} alt={e.name} slot={`${e.name}: event photo, 16:9`} className="mb-4 h-44 rounded-lg" /><Badge className="bg-accent text-accent-foreground">{e.type}</Badge><h3 className="mt-3 text-xl">{e.name}</h3><p className="font-semibold text-primary">{e.date}</p><p className="mt-2 text-muted-foreground">{e.sports}</p></Card>)}
      </div>
      <h2 className="mb-6 mt-14 text-3xl">Achievements</h2>
      {won.length === 0 && <p className="text-muted-foreground">No achievements match these filters.</p>}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {won.map((a, i) => <Card key={`${a.title}-${i}`} className="painted">{/* IMAGE SLOT: achievement photo, 16:9 */}<Photo src={a.image} alt={a.title} slot={`${a.title}: team or trophy photo, 16:9`} className="mb-4 h-44 rounded-lg" /><Badge>{a.sport} · {a.year}</Badge><h3 className="mt-3 text-xl">{a.title}</h3><p className="mt-2 text-muted-foreground">{a.players}</p></Card>)}
      </div>
    </div>
  );
}
