import type { CSSProperties, ReactNode } from "react";
import { Art, type ArtName } from "./art";
import { Dots, MiniFlower, Ring } from "./flowers";

/* Hero sunrise: a big many-layered flower rising behind the athletes, long rays fanning out of it,
   and a few small blooms in the empty corners. Everything turns slowly; the athletes react to hover. */

const f = (n: number) => n.toFixed(1);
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
    <svg viewBox="-500 -500 1000 1000" aria-hidden className="sun-layer absolute left-[57%] top-[54%] aspect-square w-[230%] -translate-x-1/2 -translate-y-1/2">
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
    <div className="sunrise relative mx-auto aspect-[1/1.06] w-full max-w-md lg:ml-auto lg:max-w-xl" role="img" aria-label="Illustration of a badminton player, a cricket batter and a footballer in front of a rising flower sun">
      <SunLayer />
      <Athlete name="badminton-smash" left={3} width={30} bottom={40} delay={1.1} tilt={1} />
      <Athlete name="batter" left={29} width={42} bottom={14} delay={0} tilt={-1} z={2} />
      <Athlete name="football-dribble" left={70} width={26} bottom={24} delay={0.7} tilt={1} z={3} />
    </div>
  );
}

/** Small flowers placed in the hero's empty corners. Positions are percentages of the content box, kept off the rails. */
export function HeroDecor(): ReactNode {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <MiniFlower tone={1} className="right-3 top-1 w-14 opacity-80 sm:left-[3%] sm:right-auto sm:top-[1%] sm:w-24" spin={1.2} />
      <MiniFlower tone={0} className="left-[44%] top-[3%] hidden w-24 opacity-75 lg:block" spin={0.9} />
      <MiniFlower tone={2} className="bottom-[2%] left-[1%] w-28 opacity-80 sm:w-32" spin={1.1} />
      <MiniFlower tone={1} className="bottom-[1%] left-[43%] hidden w-20 opacity-70 lg:block" spin={1.3} />
    </div>
  );
}
