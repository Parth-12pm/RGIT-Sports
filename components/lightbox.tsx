"use client";
/* Full-screen photo viewer: zoom with buttons, wheel, double-tap or pinch; drag to pan; arrows, swipe and keys to move. */
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { sized } from "@/lib/cloud";

export type LightboxItem = { image: string; caption: string; meta: string };
const MIN = 1, MAX = 5;

export function Lightbox({ items, index, onIndex, onClose }: { items: LightboxItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef({ x: 0, y: 0, px: 0, py: 0, dist: 0, scale: 1, t: 0 });
  const item = items[index]!;
  const reset = useCallback(() => { setScale(1); setPos({ x: 0, y: 0 }); }, []);
  const go = useCallback((d: number) => { reset(); onIndex((index + d + items.length) % items.length); }, [index, items.length, onIndex, reset]);
  const zoom = useCallback((to: number) => { const s = Math.min(MAX, Math.max(MIN, to)); setScale(s); if (s === 1) setPos({ x: 0, y: 0 }); }, []);

  useEffect(() => {
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") zoom(scale + 0.5); else if (e.key === "-") zoom(scale - 0.5); else if (e.key === "0") reset();
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", key); };
  }, [go, onClose, reset, scale, zoom]);

  const dist = () => { const [a, b] = [...pointers.current.values()]; return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0; };
  function down(e: React.PointerEvent) {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    start.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, dist: dist(), scale, t: Date.now() };
  }
  function move(e: React.PointerEvent) {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && start.current.dist) zoom(start.current.scale * (dist() / start.current.dist));
    else if (pointers.current.size === 1 && scale > 1) setPos({ x: start.current.px + e.clientX - start.current.x, y: start.current.py + e.clientY - start.current.y });
  }
  function up(e: React.PointerEvent) {
    const dx = e.clientX - start.current.x;
    const wasOne = pointers.current.size === 1;
    pointers.current.delete(e.pointerId);
    if (wasOne && scale === 1 && Math.abs(dx) > 60 && Math.abs(e.clientY - start.current.y) < 80) go(dx < 0 ? 1 : -1); // swipe
  }
  const btn = "grid size-11 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/75 focus-visible:outline-3 focus-visible:outline-white";

  return (
    <div role="dialog" aria-modal="true" aria-label={item.caption || "Photo viewer"} className="fixed inset-0 z-[90] flex flex-col bg-black/95 text-white">
      <div className="flex items-center justify-between gap-2 p-3">
        <p className="min-w-0 truncate text-sm">{index + 1} / {items.length}</p>
        <div className="flex gap-2">
          <button type="button" className={btn} aria-label="Zoom out" onClick={() => zoom(scale - 0.5)}><Minus className="size-5" /></button>
          <button type="button" className={btn} aria-label="Zoom in" onClick={() => zoom(scale + 0.5)}><Plus className="size-5" /></button>
          <button type="button" className={btn} aria-label="Reset zoom" onClick={reset}><RotateCcw className="size-5" /></button>
          <button type="button" className={btn} aria-label="Close" onClick={onClose} autoFocus><X className="size-5" /></button>
        </div>
      </div>
      <div className="relative flex-1 touch-none select-none overflow-hidden" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onWheel={(e) => zoom(scale + (e.deltaY < 0 ? 0.3 : -0.3))} onDoubleClick={() => (scale > 1 ? reset() : zoom(2.5))}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sized(item.image, 2000)} alt={item.caption || "Event photo"} draggable={false} className="absolute inset-0 m-auto max-h-full max-w-full object-contain"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`, cursor: scale > 1 ? "grab" : "zoom-in", transition: pointers.current.size ? "none" : "transform .15s" }} />
        {items.length > 1 && <>
          <button type="button" className={`${btn} absolute left-2 top-1/2 -translate-y-1/2`} aria-label="Previous photo" onPointerDown={(e) => e.stopPropagation()} onClick={() => go(-1)}><ChevronLeft className="size-6" /></button>
          <button type="button" className={`${btn} absolute right-2 top-1/2 -translate-y-1/2`} aria-label="Next photo" onPointerDown={(e) => e.stopPropagation()} onClick={() => go(1)}><ChevronRight className="size-6" /></button>
        </>}
      </div>
      <div className="p-3 text-center">
        {item.caption && <p className="font-semibold">{item.caption}</p>}
        <p className="text-sm text-white/70">{item.meta}</p>
        <p className="mt-1 hidden text-xs text-white/50 sm:block">Scroll or +/- to zoom · drag to move · arrow keys to browse · Esc to close</p>
      </div>
    </div>
  );
}
