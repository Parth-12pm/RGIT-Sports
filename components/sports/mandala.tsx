import { useId } from "react";
import { cn } from "@/lib/utils";
import {
  BadmintonRacket, Basketball, CricketBall, CricketBat, Football, Lotus, Medal, Paisley, Shuttlecock, Sneaker, TableTennisPaddle,
  TennisBall, Trophy, Volleyball, Whistle, iconList,
} from "./icons";

const ring = [CricketBall, Shuttlecock, Football, CricketBat, Basketball, BadmintonRacket, Volleyball, Trophy, TableTennisPaddle, Whistle, TennisBall, Medal];
const petalFill = ["var(--primary)", "var(--accent)", "var(--secondary)", "var(--accent)"];
const origin = { transformOrigin: "0px 0px" } as const;

/** A rangoli-style mandala whose ring carries sports icons. Rings turn in opposite directions. */
export function SportsMandala({ className, centre }: { className?: string; centre?: "football" | "lotus" }) {
  const Centre = centre === "lotus" ? Lotus : Football;
  return (
    <svg viewBox="-110 -110 220 220" aria-hidden="true" className={className} fill="none" stroke="var(--ink, #2a1033)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <circle r="106" stroke="var(--secondary)" strokeWidth="4" strokeDasharray="0.1 7.4" />
      <circle r="99" fill="var(--paper)" strokeWidth="2.5" />
      <circle r="63" fill="var(--paper)" />
      <g className="spin-slow" style={origin}>
        {ring.map((I, i) => (
          <g key={i} transform={`rotate(${i * 30}) translate(0 -81)`}><I x={-15} y={-15} width={30} height={30} /></g>
        ))}
      </g>
      <g className="spin-rev" style={origin}>
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 22.5})`}>
            <path d="M0 -29C12 -39 12 -53 0 -62C-12 -53 -12 -39 0 -29Z" fill={petalFill[i % 4]} />
            <circle cy="-47" r="2.2" fill="var(--paper)" strokeWidth="1.4" />
          </g>
        ))}
      </g>
      <circle r="28" fill="var(--accent)" strokeWidth="3" />
      <circle r="22" fill="var(--paper)" strokeWidth="1.8" strokeDasharray="2 3.4" />
      <Centre x={-17} y={-17} width={34} height={34} />
    </svg>
  );
}

const T = 260;
const tile: [React.ComponentType<React.SVGProps<SVGSVGElement>>, number, number, number, number][] = [
  [CricketBat, 8, 6, 58, -14], [Football, 100, 12, 46, 0], [Shuttlecock, 178, 4, 54, 20],
  [Trophy, 20, 92, 50, 6], [Paisley, 96, 88, 48, -28], [Volleyball, 176, 96, 44, 0],
  [BadmintonRacket, 6, 176, 58, -32], [Sneaker, 92, 184, 56, -8], [CricketBall, 186, 178, 40, 0],
  [Lotus, 130, 138, 36, 0], [Medal, 62, 42, 34, 12], [Basketball, 212, 52, 34, 0],
];

/** Tiled sports-and-paisley block print that drifts slowly. */
export function PatternField({ opacity = 0.22, className }: { opacity?: number; className?: string }) {
  const id = useId();
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} style={{ opacity }}>
      <svg className="drift absolute left-0 top-0" style={{ width: `calc(100% + ${T}px)`, height: `calc(100% + ${T}px)` }}>
        <defs>
          <pattern id={id} width={T} height={T} patternUnits="userSpaceOnUse">
            {tile.map(([I, x, y, s, r], i) => <g key={i} transform={`rotate(${r} ${x + s / 2} ${y + s / 2})`}><I x={x} y={y} width={s} height={s} /></g>)}
            {[[70, 70], [160, 60], [60, 150], [150, 170], [230, 140], [240, 236], [20, 240], [110, 250]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="var(--accent)" stroke="var(--ink, #2a1033)" strokeWidth="1.5" />)}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

/** A looping strip of sports stickers. */
export function IconBand({ className, size = "size-14" }: { className?: string; size?: string }) {
  return (
    <div aria-hidden className={cn("marquee-wrap overflow-hidden", className)}>
      <div className="marquee flex w-max items-center" style={{ animationDuration: "60s" }}>
        {[0, 1].map((c) => (
          <ul key={c} className="flex shrink-0 items-center gap-10 pr-10">{iconList.map((I, i) => <li key={i} className="flex"><I className={size} /></li>)}</ul>
        ))}
      </div>
    </div>
  );
}
