import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Art, type ArtName } from "./art";

/* Hero sunrise: a big many-layered flower rising behind the athletes, long rays fanning out of it,
   and a few small blooms in the empty corners. Everything turns slowly; the athletes react to hover. */

const f = (n: number) => n.toFixed(1);
/** A ring of n petals pointing out, each with a centre vein. */
function Ring({ n, r0, r1, w, fill, stroke, vein = true, off = 0, op = 1 }: { n: number; r0: number; r1: number; w: number; fill: string; stroke: string; vein?: boolean; off?: number; op?: number }) {
  const L = r1 - r0;
  const d = `M0 ${-r0}C${f(w)} ${f(-r0 - L * 0.25)} ${f(w)} ${f(-r1 + L * 0.3)} 0 ${-r1}C${f(-w)} ${f(-r1 + L * 0.3)} ${f(-w)} ${f(-r0 - L * 0.25)} 0 ${-r0}Z`;
  return (
    <g opacity={op}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`rotate(${f(off + (i * 360) / n)})`}>
          <path d={d} fill={fill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
          {vein && <path d={`M0 ${-r0 - L * 0.12}L0 ${-r1 + L * 0.2}`} stroke={stroke} strokeWidth="1.2" strokeLinecap="round" opacity=".55" />}
        </g>
      ))}
    </g>
  );
}
function Dots({ n, r, size, fill }: { n: number; r: number; size: number; fill: string }) {
  return <g fill={fill}>{Array.from({ length: n }, (_, i) => { const a = (i * Math.PI * 2) / n; return <circle key={i} cx={f(Math.cos(a) * r)} cy={f(Math.sin(a) * r)} r={size} />; })}</g>;
}
const INK = "#2a1033";

/** Full bloom: marigold outer petals, pink, cream, then a seed-pod centre. Radius is about 100 units. */
function Bloom({ spin = 1 }: { spin?: number }) {
  const sp = (d: number, rev?: boolean): CSSProperties => ({ animation: `${rev ? "spin-rev" : "spin-slow"} ${d * spin}s linear infinite`, transformOrigin: "0 0" });
  return (
    <g>
      <g style={sp(110)}><Ring n={20} r0={52} r1={100} w={13} fill="#ffcf5c" stroke="#a8104f" /></g>
      <g style={sp(90, true)}><Ring n={14} r0={34} r1={78} w={14} fill="#ff8fbf" stroke="#a8104f" off={6} /></g>
      <g style={sp(70)}><Ring n={10} r0={20} r1={56} w={12} fill="#fff6e6" stroke="#a8104f" off={3} /></g>
      <circle r="22" fill="#ffb000" stroke={INK} strokeWidth="1.6" />
      <Dots n={14} r={16} size={1.7} fill="#a8104f" />
      <Dots n={7} r={8} size={1.9} fill={INK} />
      <circle r="2.6" fill="#0b6b68" />
    </g>
  );
}

/** The big sunrise layer: rays plus the large flower. Drawn in a 1000 x 1000 box centred on 0,0. */
function SunLayer() {
  return (
    <svg viewBox="-500 -500 1000 1000" aria-hidden className="sun-layer absolute left-1/2 top-[56%] aspect-square w-[230%] -translate-x-1/2 -translate-y-1/2">
      <defs>
        <radialGradient id="ray-a" gradientUnits="userSpaceOnUse" r="500"><stop offset="0" stopColor="#ffb000" stopOpacity=".9" /><stop offset=".6" stopColor="#ffb000" stopOpacity=".34" /><stop offset="1" stopColor="#ffb000" stopOpacity="0" /></radialGradient>
        <radialGradient id="ray-b" gradientUnits="userSpaceOnUse" r="500"><stop offset="0" stopColor="#e8407f" stopOpacity=".75" /><stop offset=".6" stopColor="#e8407f" stopOpacity=".26" /><stop offset="1" stopColor="#e8407f" stopOpacity="0" /></radialGradient>
        <radialGradient id="glow" gradientUnits="userSpaceOnUse" r="260"><stop offset="0" stopColor="#fff2b8" stopOpacity=".95" /><stop offset="1" stopColor="#ffcf5c" stopOpacity="0" /></radialGradient>
      </defs>
      <g className="sun-rays" style={{ animation: "spin-slow 140s linear infinite", transformOrigin: "0 0" }}>
        {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M0 0L${i % 2 ? -34 : -22} -500L${i % 2 ? 34 : 22} -500Z`} transform={`rotate(${f((i * 360) / 28)})`} fill={i % 2 ? "#e8407f" : "#ffb000"} fillOpacity={i % 2 ? 0.2 : 0.3} />)}
      </g>
      <circle r="260" fill="url(#glow)" />
      <g style={{ animation: "spin-rev 160s linear infinite", transformOrigin: "0 0" }} fill="none" stroke="#a8104f" strokeOpacity=".28" strokeLinecap="round">
        <circle r="250" strokeWidth="2" strokeDasharray="0.1 9" />
        <circle r="300" strokeWidth="1.4" strokeDasharray="14 10" />
        <circle r="345" strokeWidth="2.4" strokeDasharray="0.1 14" />
      </g>
      <g transform="scale(2.05)" opacity=".92"><Bloom /></g>
    </svg>
  );
}

/** Small blooms with their own short rays, for the empty corners. */
function Satellite({ className, style, tone = 0, spin = 1 }: { className?: string; style?: CSSProperties; tone?: number; spin?: number }) {
  const [a, b] = [["#ffcf5c", "#ff8fbf"], ["#ff8fbf", "#c9f0e4"], ["#c9f0e4", "#ffcf5c"]][tone % 3]!;
  return (
    <svg viewBox="-80 -80 160 160" aria-hidden className={cn("absolute", className)} style={style}>
      <g style={{ animation: `spin-rev ${70 * spin}s linear infinite`, transformOrigin: "0 0" }} stroke="#a8104f" strokeOpacity=".35" strokeWidth="1.6" strokeLinecap="round">
        {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 -58L0 -76" strokeDasharray={i % 2 ? "0.1 5" : "none"} transform={`rotate(${i * 22.5})`} />)}
      </g>
      <g style={{ animation: `spin-slow ${60 * spin}s linear infinite`, transformOrigin: "0 0" }}><Ring n={12} r0={22} r1={56} w={10} fill={a} stroke="#a8104f" /></g>
      <g style={{ animation: `spin-rev ${50 * spin}s linear infinite`, transformOrigin: "0 0" }}><Ring n={8} r0={12} r1={38} w={9} fill={b} stroke="#a8104f" off={11} /></g>
      <circle r="12" fill="#ffb000" stroke={INK} strokeWidth="1.4" />
      <Dots n={8} r={7} size={1.3} fill="#a8104f" />
    </svg>
  );
}

const POP = "ath pointer-events-auto absolute";
function Athlete({ name, left, width, bottom, delay, tilt = 1, z = 1 }: { name: ArtName; left: number; width: number; bottom: number; delay: number; tilt?: number; z?: number }) {
  return (
    <div className={POP} style={{ left: `${left}%`, width: `${width}%`, bottom: `${bottom}%`, zIndex: z, animation: `float-y ${5 + delay}s ease-in-out ${-delay}s infinite` }}>
      <Art name={name} priority className="ath-img w-full" style={{ ["--tilt" as string]: `${tilt * -3}deg` }} />
    </div>
  );
}

/** Right-hand cell of the home hero. */
export function HeroSunrise(): ReactNode {
  return (
    <div className="sunrise relative mx-auto aspect-[1/1.02] w-full max-w-md" role="img" aria-label="Illustration of a badminton player, a cricket batter and a footballer in front of a rising flower sun">
      <SunLayer />
      <Athlete name="badminton-smash" left={-2} width={36} bottom={30} delay={1.1} tilt={1} />
      <Athlete name="batter" left={24} width={54} bottom={5} delay={0} tilt={-1} z={2} />
      <Athlete name="football-dribble" left={70} width={32} bottom={9} delay={0.7} tilt={1} z={3} />
    </div>
  );
}

/** Small flowers placed in the hero's empty corners. Positions are percentages of the content box, kept off the rails. */
export function HeroDecor(): ReactNode {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Satellite tone={1} className="left-[3%] top-[1%] w-20 opacity-80 sm:w-24" spin={1.2} />
      <Satellite tone={0} className="left-[44%] top-[3%] hidden w-24 opacity-75 lg:block" spin={0.9} />
      <Satellite tone={2} className="bottom-[2%] left-[1%] w-28 opacity-80 sm:w-32" spin={1.1} />
      <Satellite tone={1} className="bottom-[1%] left-[43%] hidden w-20 opacity-70 lg:block" spin={1.3} />
    </div>
  );
}
