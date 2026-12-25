"use client";
/* Crop dialog shown before an image is uploaded: choose the orientation, drag to position, zoom, rotate. */
import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Button } from "@/components/ui/button";

export type Shape = "portrait" | "square" | "landscape" | "wide" | "original";
export const RATIOS: Record<Exclude<Shape, "original">, number> = { portrait: 10 / 13, square: 1, landscape: 4 / 3, wide: 16 / 9 };
const LABELS: Record<Shape, string> = { portrait: "Portrait", square: "Square", landscape: "Landscape", wide: "Wide", original: "Original" };

const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("Could not read this image")); i.src = src; });

/** Draws the chosen area (after rotation) to a canvas and returns a JPEG file, longest side at most `max` px. */
export async function cropToFile(src: string, area: Area, rotation: number, name: string, max = 1800): Promise<File> {
  const img = await load(src);
  const rad = (rotation * Math.PI) / 180;
  const w = Math.abs(Math.cos(rad) * img.width) + Math.abs(Math.sin(rad) * img.height);
  const h = Math.abs(Math.sin(rad) * img.width) + Math.abs(Math.cos(rad) * img.height);
  const full = document.createElement("canvas"); full.width = w; full.height = h;
  const fx = full.getContext("2d")!; fx.translate(w / 2, h / 2); fx.rotate(rad); fx.drawImage(img, -img.width / 2, -img.height / 2);
  const k = Math.min(1, max / Math.max(area.width, area.height));
  const out = document.createElement("canvas"); out.width = Math.round(area.width * k); out.height = Math.round(area.height * k);
  out.getContext("2d")!.drawImage(full, area.x, area.y, area.width, area.height, 0, 0, out.width, out.height);
  const blob = await new Promise<Blob | null>((r) => out.toBlob(r, "image/jpeg", 0.9));
  if (!blob) throw new Error("Could not crop this image");
  return new File([blob], name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
}

/** Centre crop (a little above centre for portraits, where faces usually are) used when no manual adjusting is wanted. */
export async function autoCrop(file: File, shape: Shape): Promise<File> {
  if (shape === "original") return file;
  const url = URL.createObjectURL(file);
  try {
    const img = await load(url); const r = RATIOS[shape];
    let w = img.width, h = img.width / r;
    if (h > img.height) { h = img.height; w = h * r; }
    const y = shape === "portrait" ? (img.height - h) * 0.2 : (img.height - h) / 2;
    return await cropToFile(url, { x: (img.width - w) / 2, y, width: w, height: h }, 0, file.name);
  } finally { URL.revokeObjectURL(url); }
}

export function CropDialog({ file, initial = "portrait", shapes = ["portrait", "square", "landscape", "wide", "original"], note, onDone, onCancel }:
  { file: File; initial?: Shape; shapes?: Shape[]; note?: string; onDone: (f: File) => void; onCancel: () => void }) {
  const [src, setSrc] = useState("");
  const [natural, setNatural] = useState(1);
  const [shape, setShape] = useState<Shape>(initial);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [area, setArea] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    let live = true;
    const u = URL.createObjectURL(file); setSrc(u);
    load(u).then((i) => live && setNatural(i.width / i.height)).catch(() => live && setErr("Could not read this image"));
    return () => { live = false; URL.revokeObjectURL(u); };
  }, [file]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onCancel(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onCancel]);

  const rotated = rotation % 180 !== 0;
  const aspect = shape === "original" ? (rotated ? 1 / natural : natural) : RATIOS[shape];
  async function done() {
    if (!area) return;
    setBusy(true);
    try { onDone(await cropToFile(src, area, rotation, file.name)); } catch (e) { setErr(e instanceof Error ? e.message : "Crop failed"); setBusy(false); }
  }
  return (
    <div role="dialog" aria-modal="true" aria-label="Crop photo" className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-3 text-white sm:p-6">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 overflow-hidden">
        <p className="text-sm text-white/80">{note ?? "Choose the shape, drag the photo to position it, and zoom."} Only the part inside the frame is used.</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Orientation">
          {shapes.map((s) => <button key={s} type="button" aria-pressed={shape === s} onClick={() => setShape(s)} className={`cursor-pointer rounded-full border-2 px-3 py-1 text-sm font-bold ${shape === s ? "border-white bg-white text-black" : "border-white/40"}`}>{LABELS[s]}{s !== "original" && ` ${s === "portrait" ? "(tall)" : s === "square" ? "" : "(wide)"}`.trimEnd()}</button>)}
        </div>
        <div className="relative min-h-[40vh] flex-1 overflow-hidden rounded-xl bg-black">
          {src && <Cropper image={src} crop={crop} zoom={zoom} rotation={rotation} aspect={aspect} onCropChange={setCrop} onZoomChange={setZoom} onRotationChange={setRotation} onCropComplete={(_, px) => setArea(px)} />}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex flex-1 items-center gap-2 text-sm">Zoom<input type="range" min={1} max={4} step={0.02} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="min-w-28 flex-1" aria-label="Zoom" /></label>
          <Button type="button" variant="outline" size="sm" className="!bg-transparent !text-white" onClick={() => setRotation((r) => (r + 90) % 360)}><RotateCw className="size-4" /> Rotate</Button>
        </div>
        {err && <p role="alert" className="font-semibold text-red-300">{err}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" className="!text-white" onClick={onCancel}>Cancel</Button>
          <Button type="button" onClick={done} disabled={busy || !area}>{busy ? "Preparing..." : "Crop and upload"}</Button>
        </div>
      </div>
    </div>
  );
}
