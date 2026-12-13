import type { CSSProperties, ReactNode } from "react";

/** Desi Maximalist palette. Keys are semantic roles, values are hex. */
export const DESI = {
  marigold: "#ffb000",
  magenta: "#a8104f",
  indigo: "#4a3f8f",
  emerald: "#1f8a82",
  ink: "#2a1033",
  cream: "#fff6e6",
  skin: "#d89a6a",
} as const;

export type DesiPalette = Record<keyof typeof DESI, string>;
export type Backdrop = "none" | "mandala" | "jaali" | "diamonds";

type Props = {
  /** Raw SVG markup (unDraw, Storyset, Humaaans export...). Must come from a trusted source you bundled, never user input. */
  svg: string;
  /** Source hex -> palette role. Defaults cover unDraw's purple #6c63ff and common neutrals. */
  map?: Record<string, keyof typeof DESI>;
  palette?: Partial<DesiPalette>;
  backdrop?: Backdrop;
  className?: string;
  label?: string;
};

const DEFAULT_MAP: Record<string, keyof typeof DESI> = {
  "#6c63ff": "magenta", "#3f3d56": "ink", "#2f2e41": "ink", "#e6e6e6": "cream", "#f2f2f2": "cream",
  "#ffffff": "cream", "#ccc": "marigold", "#cccccc": "marigold", "#ffb6b6": "skin", "#a0616a": "skin",
  "#ff6584": "marigold", "#d0cde1": "emerald",
};

const norm = (h: string) => {
  const x = h.toLowerCase();
  return x.length === 4 ? "#" + [...x.slice(1)].map((c) => c + c).join("") : x;
};

/** Replace mapped hex colours in fill/stroke attributes and inline styles. Case and 3/6-digit safe. */
export function recolor(svg: string, map = DEFAULT_MAP, palette: DesiPalette = DESI): string {
  const lookup = new Map(Object.entries(map).map(([k, v]) => [norm(k), palette[v]]));
  return svg.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, (m) => lookup.get(norm(m)) ?? m);
}

/** Strip scripts and event handlers so a pasted SVG cannot run code. */
const sanitize = (s: string) =>
  s.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/\son\w+="[^"]*"/gi, "").replace(/javascript:/gi, "");

function Mandala({ c }: { c: DesiPalette }) {
  const petals = Array.from({ length: 12 }, (_, i) => (
    <path key={i} d="M0 -46C9 -34 9 -20 0 -10C-9 -20 -9 -34 0 -46Z" transform={`rotate(${i * 30})`} fill={i % 2 ? c.marigold : c.magenta} stroke={c.ink} strokeWidth="1.5" />
  ));
  return (
    <g transform="translate(50 50)">
      <circle r="48" fill={c.cream} stroke={c.ink} strokeWidth="2" />
      <circle r="42" fill="none" stroke={c.indigo} strokeWidth="1.5" strokeDasharray="1 4" strokeLinecap="round" />
      {petals}
      <circle r="9" fill={c.emerald} stroke={c.ink} strokeWidth="1.5" />
    </g>
  );
}
const Jaali = ({ c }: { c: DesiPalette }) => (
  <g stroke={c.indigo} strokeWidth="1.5" fill="none" opacity=".55">
    {Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => (
      <path key={`${i}${j}`} d={`M${i * 25} ${j * 25 + 12.5}Q${i * 25 + 12.5} ${j * 25} ${i * 25 + 25} ${j * 25 + 12.5}Q${i * 25 + 12.5} ${j * 25 + 25} ${i * 25} ${j * 25 + 12.5}Z`} />
    )))}
  </g>
);
const Diamonds = ({ c }: { c: DesiPalette }) => (
  <g>
    {Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => (
      <path key={`${i}${j}`} d={`M${i * 33 + 8} ${j * 33 + 17}l9 -9l9 9l-9 9z`} fill={(i + j) % 2 ? c.marigold : c.emerald} opacity=".5" />
    )))}
  </g>
);

export function DesiIllustration({ svg, map, palette, backdrop = "mandala", className, label }: Props): ReactNode {
  const p = { ...DESI, ...palette } as DesiPalette;
  const html = recolor(sanitize(svg), map ? { ...DEFAULT_MAP, ...map } : DEFAULT_MAP, p);
  const style: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <div className={className} style={{ position: "relative", aspectRatio: "1 / 1" }} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {backdrop !== "none" && (
        <svg viewBox="0 0 100 100" style={style} aria-hidden>
          {backdrop === "mandala" ? <Mandala c={p} /> : backdrop === "jaali" ? <Jaali c={p} /> : <Diamonds c={p} />}
        </svg>
      )}
      <div style={{ ...style, display: "grid" }} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
