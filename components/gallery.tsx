"use client";
import { useMemo, useState } from "react";
import { Lightbox } from "./lightbox";
import { sized } from "@/lib/cloud";
import type { Content } from "@/lib/schema";

type G = Content["activities"]["gallery"][number];
const fmt = (d: string) => (d ? new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");
const sel = "rounded-full border-2 border-input bg-card px-3 py-2 text-sm font-semibold";

export function Gallery({ photos }: { photos: G[] }) {
  const [cat, setCat] = useState("All");
  const [event, setEvent] = useState("All");
  const [order, setOrder] = useState<"new" | "old">("new");
  const [open, setOpen] = useState<number | null>(null);

  const cats = useMemo(() => ["All", ...Array.from(new Set(photos.map((p) => p.category || "Other")))], [photos]);
  const events = useMemo(() => ["All", ...Array.from(new Set(photos.map((p) => p.event).filter(Boolean)))], [photos]);
  const shown = useMemo(() => {
    const f = photos.filter((p) => (cat === "All" || (p.category || "Other") === cat) && (event === "All" || p.event === event));
    return [...f].sort((a, b) => (order === "new" ? b.takenOn.localeCompare(a.takenOn) : a.takenOn.localeCompare(b.takenOn)));
  }, [photos, cat, event, order]);

  if (!photos.length) return <p className="rounded-2xl border-2 border-dashed border-border p-10 text-center text-lg text-muted-foreground">Photos from our events will show up here soon.</p>;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter photos">
        {cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`cursor-pointer rounded-full border-2 px-4 py-1.5 text-sm font-bold ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>{c}</button>)}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <select aria-label="Event" className={sel} value={event} onChange={(e) => setEvent(e.target.value)}>{events.map((e) => <option key={e} value={e}>{e === "All" ? "All events" : e}</option>)}</select>
        <select aria-label="Sort" className={sel} value={order} onChange={(e) => setOrder(e.target.value as "new" | "old")}><option value="new">Newest first</option><option value="old">Oldest first</option></select>
        <span className="text-sm text-muted-foreground">{shown.length} photo{shown.length === 1 ? "" : "s"}</span>
      </div>
      {shown.length === 0 ? <p className="mt-8 text-center text-muted-foreground">No photos match this filter.</p> : (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((p, i) => (
            <li key={p.image + i}>
              <button type="button" onClick={() => setOpen(i)} className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border-2 border-border bg-card text-left shadow-md transition hover:-translate-y-1 hover:border-primary hover:shadow-xl focus-visible:outline-3 focus-visible:outline-ring" aria-label={`Open photo${p.caption ? `: ${p.caption}` : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sized(p.image, 600)} alt={p.caption || p.event || "Event photo"} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="block px-3 py-2"><span className="block truncate text-sm font-bold">{p.event || p.category}</span><span className="block truncate text-xs text-muted-foreground">{[p.category, fmt(p.takenOn)].filter(Boolean).join(" · ")}</span></span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open !== null && shown[open] && <Lightbox items={shown.map((p) => ({ image: p.image, caption: p.caption, meta: [p.event, p.category, fmt(p.takenOn)].filter(Boolean).join(" · ") }))} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
