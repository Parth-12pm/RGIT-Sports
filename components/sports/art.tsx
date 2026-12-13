import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

/* Cut-out illustrations in /public/art (transparent WebP). Palette is already maroon and cream, so they sit on the theme
   without recolouring; the .art class adds a sticker rim and soft shadow so they match the painted icons. */
const SIZES = {
  "avatar-1": [611, 700],
  "avatar-2": [602, 700],
  "avatar-3": [592, 700],
  "avatar-4": [582, 700],
  "badminton-smash": [719, 1000],
  "basketball": [600, 600],
  "basketball-dribble": [1100, 1005],
  "bat-ball": [621, 700],
  "batter": [965, 1100],
  "football": [600, 600],
  "football-dribble": [987, 1000],
  "football-volley": [1100, 1034],
  "keeper": [1100, 1013],
  "racket": [612, 700],
  "tt-lunge": [1100, 740],
  "tt-paddle": [492, 600],
  "tt-table": [1100, 501],
  "yoga-lotus": [1000, 971],
  "yoga-mat": [800, 372],
  "yoga-warrior": [1100, 980],
} as const;
export type ArtName = keyof typeof SIZES;

export function Art({ name, className, style, flip, flat, priority }: { name: ArtName; className?: string; style?: CSSProperties; flip?: boolean; flat?: boolean; priority?: boolean }) {
  const [w, h] = SIZES[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/art/${name}.webp`} width={w} height={h} alt="" aria-hidden decoding="async" loading={priority ? "eager" : "lazy"}
      className={cn(flat ? "art-flat" : "art", "select-none", className)} style={{ ...(flip ? { transform: "scaleX(-1)" } : null), ...style }} draggable={false} />
  );
}

/** Pastel sunrise tiles that keep the maroon kits readable in both themes. */
export const TILE_BGS: [string, string][] = [["#ffe29a", "#ffb86b"], ["#ffd1e1", "#ff9ec4"], ["#c9f0e4", "#7fd8c0"], ["#e2dcff", "#b9a8ff"], ["#ffd9c2", "#ff9f80"], ["#d6f0ff", "#8fd0f5"]];
