import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Darbar-style portrait frame: a cusped (multifoil) arch, like the jharokha doors and palace arches of Rajasthan.
   The photo or avatar is clipped to the arch shape and the border bands are stroked along the same path,
   so there are no gaps between the frame and the picture at any size. Viewbox is 200 x 260. */

const W = 200, H = 260, TOP = 56, SPRING = 134, L = 20, R = 180, BASE = 238, CUSPS = 5;
const f = (n: number) => n.toFixed(1);
function archPath() {
  const cx = 100;
  const rx = cx - L;
  const left = Array.from({ length: CUSPS + 1 }, (_, i) => { const t = (i / CUSPS) * (Math.PI / 2); return [cx - rx * Math.cos(t), SPRING - (SPRING - TOP) * Math.sin(t)] as const; });
  const right = left.slice(0, -1).reverse().map(([x, y]) => [W - x, y] as const);
  let d = `M${L} ${BASE}V${f(SPRING)}`;
  const seg = (a: readonly [number, number], b: readonly [number, number]) => {
    const r = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.62;
    return `A${f(r)} ${f(r)} 0 0 1 ${f(b[0])} ${f(b[1])}`;
  };
  for (let i = 1; i < left.length; i++) d += seg(left[i - 1]!, left[i]!);
  let prev = left[left.length - 1]!;
  for (const p of right) { d += seg(prev, p); prev = p; }
  d += `V${BASE}Z`;
  return d;
}
const PATH = archPath();

export type DarbarTheme = { a: string; b: string; soft: string };
/** One theme per hierarchy level, top level first. */
export const darbarThemes: DarbarTheme[] = [
  { a: "#a8104f", b: "#ffb000", soft: "#ffd7e6" },
  { a: "#0b6b68", b: "#ff7a1a", soft: "#c9f1ec" },
  { a: "#d9480f", b: "#7a1fa2", soft: "#ffe0c2" },
  { a: "#3d3a9a", b: "#ffb000", soft: "#dcdcff" },
  { a: "#1d7a3a", b: "#e8407f", soft: "#d3f3dc" },
  { a: "#8a1a8a", b: "#19a79b", soft: "#f3d6f3" },
];
export const themeFor = (i: number) => darbarThemes[i % darbarThemes.length]!;

/** Render once per page that uses frames: the clip shared by every portrait. */
export function DarbarDefs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs><clipPath id="darbar-clip" clipPathUnits="objectBoundingBox"><path d={PATH} transform={`scale(${1 / W} ${1 / H})`} /></clipPath></defs>
    </svg>
  );
}

export function DarbarFrame({ theme = 0, children, className }: { theme?: number; children: ReactNode; className?: string }) {
  const t = themeFor(theme);
  const INK = "#2a1033";
  const band = (w: number, stroke: string, extra?: CSSProperties & { dash?: string }) => (
    <path d={PATH} fill="none" stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={extra?.dash} />
  );
  return (
    <div className={cn("relative mx-auto aspect-[200/260] w-full", className)}>
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "url(#darbar-clip)", background: t.soft }}>{children}</div>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
        {/* plinth */}
        <rect x="6" y="240" width="188" height="14" rx="3" fill={t.a} stroke={INK} strokeWidth="2.5" />
        <path d="M14 247H186" stroke={t.b} strokeWidth="3" strokeDasharray="0.1 8" strokeLinecap="round" />
        {/* border bands, widest first so each narrower one paints over the middle of the last */}
        {band(24, INK)}
        {band(21, t.b)}
        {band(16, t.a)}
        {band(12, "#fff6e6")}
        {band(9, t.a)}
        {band(4.5, t.b, { dash: "0.1 6.5" })}
        {band(2.4, INK)}
        {/* finial */}
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <path d="M100 42C90 30 93 16 100 6C107 16 110 30 100 42Z" fill={t.b} />
          <path d="M100 40C80 38 76 26 80 18C90 20 98 28 100 40ZM100 40C120 38 124 26 120 18C110 20 102 28 100 40Z" fill={t.a} />
          <circle cx="100" cy="46" r="4" fill="#fff6e6" />
        </g>
      </svg>
    </div>
  );
}
