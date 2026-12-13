import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CricketBall, Football, Lotus, Medal, Paisley, Shuttlecock, Trophy } from "./icons";

const INK = "var(--ink, #2a1033)";
const origin = { transformOrigin: "0px 0px" } as const;
const polar = (r: number, deg: number) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)] as const;
const starPath = (n: number, r1: number, r2: number, rot = -90) =>
  "M" + Array.from({ length: n * 2 }, (_, i) => { const [x, y] = polar(i % 2 ? r2 : r1, rot + (i * 180) / n); return `${x.toFixed(1)} ${y.toFixed(1)}`; }).join("L") + "Z";

/* ---------- small patterned overlay used behind avatars ---------- */
export function PatternOverlay({ variant }: { variant: number }) {
  const id = useId();
  const tile: ReactNode[] = [
    <g key="a"><circle cx="11" cy="11" r="1.8" /><path d="M11 1V4M11 18V21M1 11H4M18 11H21" /></g>,
    <path key="b" d="M11 1L21 11L11 21L1 11Z" />,
    <path key="c" d="M11 4V18M4 11H18" />,
    <path key="d" d="M0 11A11 11 0 0 0 22 11M-11 22A11 11 0 0 0 11 22M11 22A11 11 0 0 0 33 22" />,
  ];
  return (
    <svg aria-hidden className="absolute inset-0 size-full" fill="none" stroke="#fff3d6" strokeWidth="1.6" opacity=".55">
      <defs><pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">{tile[variant % tile.length]}</pattern></defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** A light, static halo for portraits (cheap to render many times). */
export function Halo({ className }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden className={className} fill="none" stroke="#fff3d6" strokeWidth="2.4">
      <circle r="96" strokeDasharray="0.1 7" strokeWidth="4" strokeLinecap="round" />
      <circle r="84" fill="#fff3d6" fillOpacity=".38" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -50C13 -62 13 -76 0 -84C-13 -76 -13 -62 0 -50Z" transform={`rotate(${i * 30})`} fill="#fff3d6" fillOpacity=".5" />)}
    </svg>
  );
}

/* ---------- full-width pattern bands ---------- */
export type Band = "paisley" | "lotus" | "jaali" | "arches" | "zigzag";
const octa = starPath(8, 19, 9.5);

function bandTile(v: Band): { w: number; bg: string; el: ReactNode } {
  switch (v) {
    case "paisley":
      return { w: 112, bg: "var(--paper)", el: <g>
        <g transform="translate(6 8)"><Paisley width="40" height="40" fill="var(--primary)" /></g>
        <g transform="translate(106 8) scale(-1 1)"><Paisley width="40" height="40" fill="var(--secondary)" /></g>
        {[56, 62, 68].map((x) => <circle key={x} cx={x} cy="28" r="2.4" fill="var(--accent)" stroke={INK} strokeWidth="1.4" />)}
      </g> };
    case "lotus":
      return { w: 88, bg: "var(--paper)", el: <g>
        <Lotus x="4" y="8" width="40" height="40" />
        <path d="M66 10L78 28L66 46L54 28Z" fill="var(--accent)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="66" cy="28" r="3" fill="var(--primary)" stroke={INK} strokeWidth="1.6" />
      </g> };
    case "jaali":
      return { w: 56, bg: "var(--secondary)", el: <g transform="translate(28 28)" strokeLinejoin="round">
        <path d={octa} fill="var(--accent)" stroke={INK} strokeWidth="2.2" /><path d={starPath(8, 8, 4)} fill="var(--paper)" stroke={INK} strokeWidth="1.6" />
        <path d="M-28 -28L-22 -22M28 -28L22 -22M-28 28L-22 22M28 28L22 22" stroke="#fff3d6" strokeWidth="2.4" strokeLinecap="round" />
      </g> };
    case "arches":
      return { w: 60, bg: "var(--primary)", el: <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M8 56V30C8 16 18 8 30 4C42 8 52 16 52 30V56Z" fill="var(--paper)" stroke={INK} strokeWidth="2.5" />
        <path d="M16 56V32C16 22 22 17 30 14C38 17 44 22 44 32V56Z" fill="var(--accent)" stroke={INK} strokeWidth="2.2" />
        <circle cx="30" cy="34" r="3.4" fill="var(--secondary)" stroke={INK} strokeWidth="1.6" />
      </g> };
    default:
      return { w: 48, bg: "var(--paper)", el: <g fill="none" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter">
        {[["var(--primary)", 2], ["var(--accent)", 13], ["var(--secondary)", 24], ["#4a3f8f", 35], ["var(--primary)", 46]].map(([c, y], i) => <path key={i} d={`M0 ${y as number + 8}L12 ${y as number}L24 ${y as number + 8}L36 ${y as number}L48 ${y as number + 8}`} stroke={c as string} />)}
      </g> };
  }
}

/** A looping decorative strip. Each variant is a different block-print motif. */
export function PatternBand({ variant, className, reverse = false }: { variant: Band; className?: string; reverse?: boolean }) {
  const id = useId();
  const { w, bg, el } = bandTile(variant);
  return (
    <div aria-hidden className={cn("relative h-14 overflow-hidden border-y-[3px] border-[var(--edge)]", className)} style={{ background: bg }}>
      <svg className="drift-x absolute left-0 top-0 h-full" style={{ width: `calc(100% + ${w}px)`, ["--tile" as string]: `${w}px`, animationDirection: reverse ? "reverse" : "normal" }}>
        <defs><pattern id={id} width={w} height="56" patternUnits="userSpaceOnUse">{el}</pattern></defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

/** Saree-border rail for the left and right page margins on wide screens. */
export function Rail({ side }: { side: "left" | "right" }) {
  const id = useId();
  const H = 300;
  return (
    <div aria-hidden className={cn("pointer-events-none fixed inset-y-0 z-[5] hidden w-11 overflow-hidden bg-[var(--paper)] xl:block", side === "left" ? "left-0 border-r-[3px]" : "right-0 border-l-[3px]")} style={{ borderColor: "var(--edge)" }}>
      <svg className="drift-y absolute left-0 top-0 w-full" style={{ height: `calc(100% + ${H}px)`, ["--tile" as string]: `${H}px` }}>
        <defs>
          <pattern id={id} width="44" height={H} patternUnits="userSpaceOnUse">
            <Lotus x="4" y="6" width="36" height="36" />
            <path d="M22 50L32 68L22 86L12 68Z" fill="var(--accent)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <g transform="translate(5 96)"><Paisley width="34" height="34" fill="var(--primary)" /></g>
            <CricketBall x="6" y="140" width="32" height="32" />
            <path d="M22 182L32 200L22 218L12 200Z" fill="var(--secondary)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <g transform="translate(39 226) scale(-1 1)"><Paisley width="34" height="34" fill="var(--secondary)" /></g>
            <Shuttlecock x="6" y="262" width="32" height="32" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

/** Geometric star rangoli: turning octagrams around a lotus. */
export function StarRangoli({ className }: { className?: string }) {
  return (
    <svg viewBox="-110 -110 220 220" aria-hidden className={className} fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
      <circle r="104" stroke="var(--primary)" strokeWidth="4" strokeDasharray="0.1 7.4" />
      <g className="spin-slow" style={origin}>
        {Array.from({ length: 8 }, (_, i) => { const [x, y] = polar(86, i * 45); return <path key={i} d="M0 -13L9 0L0 13L-9 0Z" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i * 45})`} fill={i % 2 ? "var(--accent)" : "var(--secondary)"} />; })}
      </g>
      <circle r="72" fill="var(--paper)" />
      <g className="spin-rev" style={origin}>
        <path d={starPath(8, 70, 40)} fill="var(--primary)" />
        <path d={starPath(8, 52, 30, -67.5)} fill="var(--accent)" />
      </g>
      <g className="spin-slow" style={origin}><path d={starPath(8, 36, 20)} fill="var(--secondary)" /></g>
      <circle r="19" fill="var(--paper)" strokeWidth="2" />
      <Lotus x={-15} y={-15} width={30} height={30} />
    </svg>
  );
}

/** Kolam rosette: interlaced loops over a field of dots. */
export function Kolam({ className }: { className?: string }) {
  const dots: [number, number][] = [];
  for (let r = -4; r <= 4; r++) { const n = 9 - 2 * Math.abs(r); for (let c = 0; c < n; c++) dots.push([(c - (n - 1) / 2) * 20, r * 20]); }
  const colors = ["var(--primary)", "var(--secondary)", "var(--accent)", "#4a3f8f"];
  return (
    <svg viewBox="-110 -110 220 220" aria-hidden className={className} fill="none" strokeLinecap="round">
      <circle r="104" stroke={INK} strokeWidth="2.4" fill="var(--paper)" />
      <g className="spin-slow" style={origin} strokeWidth="5">
        {colors.map((c, i) => <ellipse key={i} rx="76" ry="28" transform={`rotate(${i * 45})`} stroke={INK} strokeOpacity="1" strokeWidth="9" />)}
        {colors.map((c, i) => <ellipse key={`c${i}`} rx="76" ry="28" transform={`rotate(${i * 45})`} stroke={c} />)}
      </g>
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill="#fff3d6" stroke={INK} strokeWidth="1.6" />)}
    </svg>
  );
}

/** Small ornament under section titles. */
const motifs = [Lotus, Paisley, Trophy, Shuttlecock, Medal, Football];
export function TitleOrnament({ motif = 0 }: { motif?: number }) {
  const M = motifs[motif % motifs.length]!;
  const rule = <span className="flex items-center gap-1.5"><span className="h-[3px] w-10 rounded bg-primary sm:w-20" /><span className="size-2 rotate-45 bg-accent ring-2 ring-[var(--ink,#2a1033)]" /></span>;
  return (
    <div aria-hidden className="mx-auto mt-4 flex items-center justify-center gap-3">
      {rule}<M className="size-10" /><span className="scale-x-[-1]">{rule}</span>
    </div>
  );
}

/* ---------- modern organic blobs with a sports sticker, spinning on hover ---------- */
const blobPaths = [
  "M44 6C64 0 90 14 92 40C94 66 74 90 48 90C22 90 2 72 6 46C9 28 26 12 44 6Z",
  "M50 4C74 8 94 28 88 54C82 80 58 94 36 86C14 78 2 56 10 34C18 14 32 2 50 4Z",
  "M30 10C52 -2 86 12 92 42C98 70 70 92 44 90C18 88 -2 66 6 42C10 28 18 16 30 10Z",
  "M52 2C78 6 96 30 90 56C84 82 54 96 30 84C8 72 0 44 14 24C24 10 38 0 52 2Z",
];
const blobColors = ["var(--primary)", "var(--secondary)", "var(--accent)", "#4a3f8f", "#e8407f", "#19a79b"];
const blobIcons = [CricketBall, Football, Shuttlecock, Trophy, Medal, Lotus, Paisley];
/** A row of scattered blobs that sits in its own space, so it never covers text or cards. */
export function BlobRow({ seed = 0, className }: { seed?: number; className?: string }) {
  const n = 7;
  const rnd = (i: number, k: number) => { const x = Math.sin((seed + 1) * 97.13 + i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  return (
    <div aria-hidden className={cn("relative mx-auto h-28 w-full max-w-6xl overflow-x-clip sm:h-36", className)}>
      {Array.from({ length: n }, (_, i) => {
        const size = 56 + Math.round(rnd(i, 1) * 44);
        const Icon = blobIcons[Math.floor(rnd(i, 2) * blobIcons.length)]!;
        return (
          <div key={i} className={cn("absolute", i > 4 && "hidden sm:block", i === 5 && "hidden md:block", i === 6 && "hidden lg:block")}
            style={{ left: `min(${((i / n) * 100 + rnd(i, 3) * (100 / n - 9)).toFixed(2)}%, calc(100% - min(${size}px, 11vw) - 6px))`, top: `${6 + rnd(i, 4) * 40}%` }}>
            <div className="blob" style={{ width: `min(${size}px, 11vw)`, aspectRatio: "1" }}>
              <div className="float-y relative size-full" style={{ animationDelay: `${-rnd(i, 5) * 5}s` }}>
                <svg viewBox="0 0 96 96" className="size-full overflow-visible" style={{ transform: `rotate(${Math.round(rnd(i, 6) * 360)}deg)` }}>
                  <path d={blobPaths[Math.floor(rnd(i, 7) * blobPaths.length)]} fill={blobColors[Math.floor(rnd(i, 8) * blobColors.length)]} stroke="var(--ink,#2a1033)" strokeWidth="3" strokeLinejoin="round" opacity=".92" />
                </svg>
                <Icon className="absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
