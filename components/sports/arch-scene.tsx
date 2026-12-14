import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DarbarFrame } from "./darbar";
import { Lotus, Shuttlecock } from "./icons";
import { Art } from "./art";

const spot = (left: number, width: number, bottom: number, delay = 0): { className: string; style: CSSProperties } => ({
  className: "absolute",
  style: { left: `${left}%`, width: `${width}%`, bottom: `${bottom}%`, animation: `float-y ${5 + delay}s ease-in-out ${-delay}s infinite` },
});
const sticker = (left: number, top: number, w: number, delay: number): { className: string; style: CSSProperties } => ({
  className: "float-y absolute",
  style: { left: `${left}%`, top: `${top}%`, width: `${w}%`, transform: "translate(-50%,-50%)", animationDelay: `${delay}s` },
});

/** Pale sunrise sky with a slow-turning mandala sun and a toran ground strip, light enough for maroon kits to pop. */
function Backdrop({ stops, sun }: { stops: [string, string, string]; sun: string }) {
  const petals = (n: number, r0: number, r1: number, w: number, fill: string, op: number) =>
    Array.from({ length: n }, (_, i) => (
      <path key={i} d={`M0 ${-r0}C${w} ${-r0 - (r1 - r0) * 0.3} ${w} ${-r1 + (r1 - r0) * 0.25} 0 ${-r1}C${-w} ${-r1 + (r1 - r0) * 0.25} ${-w} ${-r0 - (r1 - r0) * 0.3} 0 ${-r0}Z`} transform={`rotate(${(i * 360) / n})`} fill={fill} opacity={op} />
    ));
  return (
    <svg viewBox="0 0 200 260" aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={stops[0]} /><stop offset=".55" stopColor={stops[1]} /><stop offset="1" stopColor={stops[2]} /></linearGradient>
        <radialGradient id="sunglow"><stop offset="0" stopColor="#fff6d8" stopOpacity="1" /><stop offset=".6" stopColor={sun} stopOpacity=".5" /><stop offset="1" stopColor={sun} stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="200" height="260" fill="url(#sky)" />
      <g stroke="#a8104f" strokeOpacity=".12" strokeWidth="1" fill="none">
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${i * 34 - 10} 0Q${i * 34 + 7} 20 ${i * 34 - 10} 40T${i * 34 - 10} 80T${i * 34 - 10} 120`} />)}
      </g>
      <g transform="translate(100 120)">
        <path d="M-95 0A95 95 0 0 1 95 0A95 95 0 0 1 -95 0Z" fill="url(#sunglow)" />
        <g style={{ animation: "spin-slow 90s linear infinite", transformOrigin: "0 0" }}>
          {petals(16, 40, 92, 13, "#fff6e6", 0.35)}
          {petals(12, 30, 66, 10, "#ffb000", 0.22)}
        </g>
        <g style={{ animation: "spin-rev 60s linear infinite", transformOrigin: "0 0" }}>{petals(8, 12, 40, 8, "#a8104f", 0.14)}</g>
        <path d="M-52 0A52 52 0 0 1 52 0" fill="none" stroke="#a8104f" strokeOpacity=".4" strokeWidth="1.4" strokeDasharray="0.1 5" strokeLinecap="round" />
      </g>
      <path d="M0 226C40 218 70 232 100 224C130 216 160 230 200 222L200 260L0 260Z" fill="#2a1033" />
      <path d="M0 246H200" stroke="#ffb000" strokeWidth="2.4" strokeDasharray="0.1 7" strokeLinecap="round" />
      <g fill="#a8104f">{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${i * 15 - 2} 252L${i * 15 + 5.5} 260L${i * 15 + 13} 252Z`} />)}</g>
    </svg>
  );
}

/** Painted palace arch: a badminton smash and a cricket drive, or a seated yoga practitioner. */
export function ArchScene({ scene = "team", className }: { scene?: "team" | "yoga"; className?: string }): ReactNode {
  const yoga = scene === "yoga";
  return (
    <div className={cn("mx-auto w-full max-w-sm", className)} role="img" aria-label={yoga ? "Illustration of a person meditating in a palace arch" : "Illustration of a badminton player mid-smash and a cricket batter in a palace arch"}>
      <DarbarFrame theme={yoga ? 1 : 0}>
        <div className="absolute inset-0 overflow-hidden">
          <Backdrop stops={yoga ? ["#d6f0ff", "#ffd9c2", "#ffc08a"] : ["#ffe9b8", "#ffc7a3", "#ff9ab5"]} sun={yoga ? "#ffb23d" : "#ff7a4d"} />
          {yoga ? (
            <>
              <div {...spot(20, 60, 10)}><Art name="yoga-lotus" priority className="w-full" /></div>
              <div {...sticker(18, 26, 10, 1)}><Lotus className="w-full" /></div>
              <div {...sticker(84, 32, 9, 1.6)}><Lotus className="w-full" /></div>
            </>
          ) : (
            <>
              <div {...spot(2, 46, 31, 1.1)}><Art name="badminton-smash" priority className="w-full" /></div>
              <div {...spot(34, 66, 9, 0)}><Art name="batter" priority className="w-full" /></div>
              <div {...sticker(24, 20, 8, 0.9)}><Shuttlecock className="w-full" /></div>
            </>
          )}
        </div>
      </DarbarFrame>
    </div>
  );
}
