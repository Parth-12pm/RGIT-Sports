"use client";
/* Recursive editor: renders any section of the content, with add, remove and reorder for every list. */
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { GALLERY_CATEGORIES } from "@/lib/cloud";
import { CropDialog, type Shape } from "./cropper";

export type Json = string | Json[] | { [k: string]: Json };

const member = { name: "New member", branch: "", photo: "", gender: "" };
const role = { title: "New role", members: [member] };
const link = { label: "New link", href: "/" };
const card = { title: "New card", text: "" };
/** Blank item for each list, so lists can be added to even when empty. */
const blanks: Record<string, Json> = {
  nav: link, footerLinks: link, marquee: "New item", sports: "New sport", highlights: { title: "", text: "", when: "" }, items: { tag: "Notice", text: "", date: "", href: "/contact" }, people: { name: "", role: "", contact: "" }, facilities: card, support: card,
  stats: { value: "", label: "" }, events: { name: "New event", year: "", date: "", type: "", sports: "", image: "" },
  achievements: { title: "New achievement", year: "", sport: "", players: "", image: "" }, gallery: { image: "", caption: "", event: "", category: "Other", takenOn: "" },
  levels: { name: "New level", layout: "cards", roles: [role] }, roles: role, members: member,
};
const names: Record<string, string> = { seo: "Search engine (SEO)", href: "Link", ogImage: "Social share image", mapQuery: "Map search text", levels: "Hierarchy levels (top first)" };
const pretty = (k: string) => names[k] ?? k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const imageKeys = new Set(["image", "photo", "logo", "ogImage", "heroImage"]);

/** Uploads one image straight to Cloudinary with a server-signed request and returns its URL. */
export async function uploadImage(file: File): Promise<string> {
  if (file.size > 8_000_000) throw new Error(`${file.name} is over 8 MB`);
  const signed = await fetch("/api/admin/upload", { method: "POST" });
  const info = (await signed.json()) as { url?: string; fields?: Record<string, string>; error?: string };
  if (!signed.ok || !info.url || !info.fields) throw new Error(info.error ?? "Log in again");
  const form = new FormData();
  Object.entries(info.fields).forEach(([k, v]) => form.append(k, v));
  form.append("file", file);
  const res = await fetch(info.url, { method: "POST", body: form });
  const out = (await res.json()) as { secure_url?: string; error?: { message: string } };
  if (!out.secure_url) throw new Error(out.error?.message ?? "Upload failed");
  return out.secure_url;
}

/** Default crop shape and the shapes offered for each kind of image field. */
const cropFor: Record<string, { initial: Shape; shapes?: Shape[]; note?: string }> = {
  photo: { initial: "portrait", shapes: ["portrait", "square"], note: "Team photos are shown in a tall arch frame, so Portrait fits best. Keep the face in the upper middle." },
  heroImage: { initial: "portrait", shapes: ["portrait", "square"] },
  logo: { initial: "square", shapes: ["square", "original"] },
  ogImage: { initial: "wide", shapes: ["wide", "original"], note: "Social share image, shown wide (about 1.9 : 1)." },
};

function ImageField({ value, onChange, field }: { value: string; onChange: (v: string) => void; field: string }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState<File | null>(null);
  async function upload(file?: File) {
    if (!file) return;
    setStatus("Uploading...");
    try { onChange(await uploadImage(file)); setStatus("Uploaded. Press Save."); }
    catch (e) { setStatus(e instanceof Error ? e.message : "Upload failed"); }
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      {value && <img src={value} alt="" className="size-14 rounded-lg bg-white object-cover" />}
      <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-input px-3 py-1 text-sm font-semibold focus-within:outline-3 focus-within:outline-ring">
        <Upload className="size-4" /> Upload<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setStatus(""); setPending(f); } e.target.value = ""; }} />
      </label>
      {value && <Button type="button" variant="ghost" size="sm" onClick={() => onChange("")}>Remove image</Button>}
      <span role="status" className="text-sm">{status}</span>
      {pending && <CropDialog file={pending} {...(cropFor[field] ?? { initial: "landscape" })} onCancel={() => setPending(null)} onDone={(f) => { setPending(null); void upload(f); }} />}
    </div>
  );
}

export function Editor({ value, field, onChange }: { value: Json; field: string; onChange: (v: Json) => void }) {
  if (typeof value === "string") {
    if (imageKeys.has(field)) return <ImageField value={value} onChange={onChange} field={field} />;
    if (field === "layout") return <select aria-label="Layout" className="rounded-lg border-2 border-input bg-background p-2" value={value} onChange={(e) => onChange(e.target.value)}><option value="cards">Large photo cards</option><option value="compact">Compact list</option></select>;
    if (field === "category") return <select aria-label="Category" className="rounded-lg border-2 border-input bg-background p-2" value={value} onChange={(e) => onChange(e.target.value)}>{GALLERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>;
    if (field === "takenOn") return <input type="date" aria-label="Date taken" className="rounded-lg border-2 border-input bg-background p-2" value={value} onChange={(e) => onChange(e.target.value)} />;
    if (field === "gender") return <select aria-label="Avatar (used until a photo is uploaded)" className="rounded-lg border-2 border-input bg-background p-2" value={value} onChange={(e) => onChange(e.target.value)}><option value="">Avatar: pick from name</option><option value="male">Avatar: male</option><option value="female">Avatar: female</option></select>;
    const long = value.length > 70 || ["text", "intro", "description", "players"].includes(field);
    return long ? <Textarea aria-label={pretty(field)} value={value} onChange={(e) => onChange(e.target.value)} /> : <Input aria-label={pretty(field)} value={value} onChange={(e) => onChange(e.target.value)} />;
  }
  if (Array.isArray(value)) {
    const swap = (i: number, j: number) => { const next = [...value]; [next[i], next[j]] = [next[j]!, next[i]!]; onChange(next); };
    return (
      <div className="space-y-2">
        {value.map((item, i) => {
          const o = typeof item === "object" && !Array.isArray(item) ? item : null;
          const label = o ? String(o.name || o.title || o.label || o.caption || (o.event ? `${o.event} · ${o.category ?? ""} ${o.takenOn ?? ""}` : `Item ${i + 1}`)) : String(item);
          const controls = (
            <div className="flex gap-1">
              <Button type="button" variant="outline" size="sm" aria-label={`Move ${label} up`} disabled={i === 0} onClick={() => swap(i, i - 1)}><ArrowUp className="size-4" /></Button>
              <Button type="button" variant="outline" size="sm" aria-label={`Move ${label} down`} disabled={i === value.length - 1} onClick={() => swap(i, i + 1)}><ArrowDown className="size-4" /></Button>
              <Button type="button" variant="destructive" size="sm" aria-label={`Delete ${label}`} onClick={() => { if (confirm(`Delete "${label}"?`)) onChange(value.filter((_, x) => x !== i)); }}><Trash2 className="size-4" /></Button>
            </div>
          );
          const child = <Editor value={item} field={field} onChange={(v) => onChange(value.map((x, n) => (n === i ? v : x)))} />;
          return o ? (
            <details key={i} className="rounded-lg border-2 p-3">
              <summary className="cursor-pointer font-semibold">{label}</summary>
              <div className="my-2 flex justify-end">{controls}</div>{child}
            </details>
          ) : <div key={i} className="flex gap-2"><div className="flex-1">{child}</div>{controls}</div>;
        })}
        <Button type="button" variant="accent" size="sm" onClick={() => onChange([...value, structuredClone(blanks[field] ?? "")])}><Plus className="size-4" /> Add to {pretty(field).toLowerCase()}</Button>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {Object.entries(value).map(([k, v]) => (
        <div key={k}>
          <p className="mb-1 font-bold">{pretty(k)}</p>
          <div className={typeof v === "string" ? "" : "border-l-4 border-border pl-3"}><Editor value={v} field={k} onChange={(n) => onChange({ ...value, [k]: n })} /></div>
        </div>
      ))}
    </div>
  );
}
