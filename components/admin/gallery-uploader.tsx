"use client";
/* Multi-photo uploader: pick several photos once, set the shared details, and every photo is added to the gallery. */
import { useState } from "react";
import type { Content } from "@/lib/schema";
import { GALLERY_CATEGORIES } from "@/lib/cloud";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { uploadImage } from "./editor";
import { autoCrop, CropDialog, type Shape } from "./cropper";

type Item = Content["activities"]["gallery"][number];
const field = "w-full rounded-lg border-2 border-input bg-background p-2";

export function GalleryUploader({ events, onAdd }: { events: string[]; onAdd: (items: Item[]) => void }) {
  const [event, setEvent] = useState("");
  const [category, setCategory] = useState<string>("Other");
  const [takenOn, setTakenOn] = useState("");
  const [caption, setCaption] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [shape, setShape] = useState<Shape>("original");
  const [adjust, setAdjust] = useState(false);
  const [ask, setAsk] = useState<{ file: File; resolve: (f: File | null) => void } | null>(null);
  const crop = (file: File) => new Promise<File | null>((resolve) => setAsk({ file, resolve }));

  async function go() {
    if (!files.length) return setMsg("Choose at least one photo.");
    setBusy(true);
    const done: Item[] = [];
    const failed: string[] = [];
    for (const [i, f] of files.entries()) {
      setMsg(`Uploading ${i + 1} of ${files.length}...`);
      try {
        const ready = adjust ? await crop(f) : await autoCrop(f, shape);
        if (!ready) { failed.push(`${f.name}: skipped`); continue; }
        done.push({ image: await uploadImage(ready), caption, event, category, takenOn });
      }
      catch (e) { failed.push(`${f.name}: ${e instanceof Error ? e.message : "failed"}`); }
    }
    if (done.length) onAdd(done);
    setFiles([]);
    setBusy(false);
    setMsg(`${done.length} added.${done.length ? " Press Save changes to publish them." : ""}${failed.length ? ` Failed: ${failed.join("; ")}` : ""}`);
  }

  return (
    <div className="mb-4 space-y-3 rounded-xl border-2 border-dashed border-primary p-4">
      <p className="font-bold text-primary">Add photos</p>
      <p className="text-sm text-muted-foreground">Pick many photos at once. They all get the details below, and visitors can filter and sort by them. You can edit any single photo afterwards in the list.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold">Event
          <Input list="gallery-events" value={event} onChange={(e) => setEvent(e.target.value)} placeholder="Choose or type an event" />
          <datalist id="gallery-events">{events.map((e) => <option key={e} value={e} />)}</datalist>
        </label>
        <label className="text-sm font-semibold">Category
          <select className={field} value={category} onChange={(e) => setCategory(e.target.value)}>{GALLERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <label className="text-sm font-semibold">Date taken
          <input type="date" className={field} value={takenOn} onChange={(e) => setTakenOn(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">Caption (optional, same for all)
          <Input value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={120} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-semibold">Photo shape
          <select className={field} value={shape} onChange={(e) => setShape(e.target.value as Shape)} disabled={adjust}>
            <option value="original">Keep as taken</option><option value="portrait">Portrait (tall)</option><option value="square">Square</option><option value="landscape">Landscape (wide)</option>
          </select>
        </label>
        <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold"><input type="checkbox" checked={adjust} onChange={(e) => setAdjust(e.target.checked)} className="size-4" /> Let me crop each photo myself</label>
      </div>
      <input type="file" multiple accept="image/jpeg,image/png,image/webp" aria-label="Photos" className="block w-full text-sm" onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" onClick={go} disabled={busy || !files.length}>{busy ? "Uploading..." : `Upload ${files.length || ""} photo${files.length === 1 ? "" : "s"}`}</Button>
        <span role="status" className="text-sm font-semibold">{msg}</span>
      </div>
      {ask && <CropDialog file={ask.file} initial={shape === "original" ? "landscape" : shape} shapes={["portrait", "square", "landscape", "original"]} onCancel={() => { ask.resolve(null); setAsk(null); }} onDone={(f) => { ask.resolve(f); setAsk(null); }} />}
    </div>
  );
}
