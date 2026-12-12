import { useId, type SVGProps } from "react";

/* Sticker-style sports icons: one outline weight, flat fills, 64x64 grid.
   Outline colour comes from the --ink CSS variable (dark in light mode, cream in dark mode). */
type P = SVGProps<SVGSVGElement>;
const INK = "var(--ink, #2a1033)";
const C = { red: "#d62839", wood: "#f0b968", cream: "#fff3d6", pink: "#a8104f", teal: "#0b6b68", gold: "#ffb000", orange: "#ee7a1d", blue: "#2f6fdb", lime: "#c6e23a", grey: "#cfd6df", plum: "#4a3f8f" };

function Svg({ children, ...p }: P) {
  return <svg viewBox="0 0 64 64" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} stroke={INK} data-sticker="" {...p}>{children}</svg>;
}
const poly = (cx: number, cy: number, r: number, rot = -90) =>
  Array.from({ length: 5 }, (_, i) => { const a = ((rot + i * 72) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const; });
const pts = (v: readonly (readonly [number, number])[]) => v.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export function CricketBall(p: P) {
  return (
    <Svg {...p}>
      <circle cx="32" cy="32" r="26" fill={C.red} />
      <path d="M20 9 Q36 32 20 55" fill="none" strokeWidth="1.8" /><path d="M44 9 Q28 32 44 55" fill="none" strokeWidth="1.8" />
      <path d="M26 12 Q40 32 26 52" fill="none" stroke={C.cream} strokeWidth="2" strokeDasharray="1.6 3" />
      <path d="M15 20 Q18 14 24 11" fill="none" stroke="#fff" strokeWidth="3" opacity=".55" />
    </Svg>
  );
}
export function CricketBat(p: P) {
  return (
    <Svg {...p}>
      <g transform="rotate(40 32 32)">
        <rect x="27" y="1" width="10" height="21" rx="3.5" fill={C.teal} />
        <path d="M27 7H37M27 11H37M27 15H37" strokeWidth="1.6" fill="none" />
        <path d="M24 21 H40 L42 55 Q42 62 36 62 H28 Q22 62 22 55 Z" fill={C.wood} />
        <path d="M32 24 V59" strokeWidth="1.6" fill="none" /><path d="M26 56 H38" strokeWidth="1.6" fill="none" />
      </g>
    </Svg>
  );
}
export function Stumps(p: P) {
  return (
    <Svg {...p}>
      {[14, 28, 42].map((x) => <rect key={x} x={x} y="14" width="8" height="44" rx="2.5" fill={C.wood} />)}
      <rect x="14" y="8" width="17" height="5.5" rx="2" fill={C.cream} /><rect x="33" y="8" width="17" height="5.5" rx="2" fill={C.cream} />
      <path d="M8 58H56" fill="none" />
    </Svg>
  );
}
export function Football(p: P) {
  const id = useId();
  const centre = poly(32, 32, 9);
  const spokes = poly(32, 32, 19);
  const patches = poly(32, 32, 27, -54);
  return (
    <Svg {...p}>
      <defs><clipPath id={id}><circle cx="32" cy="32" r="26" /></clipPath></defs>
      <circle cx="32" cy="32" r="26" fill="#fff" />
      <g clipPath={`url(#${id})`} strokeWidth="2.2">
        {spokes.map((s, i) => <line key={i} x1={centre[i]![0]} y1={centre[i]![1]} x2={s[0]} y2={s[1]} />)}
        {spokes.map((s, i) => <g key={i}><line x1={s[0]} y1={s[1]} x2={patches[i]![0]} y2={patches[i]![1]} /><line x1={s[0]} y1={s[1]} x2={patches[(i + 4) % 5]![0]} y2={patches[(i + 4) % 5]![1]} /></g>)}
        {patches.map((c, i) => <polygon key={i} points={pts(poly(c[0], c[1], 8, -54 + i * 72 + 180))} fill={INK} />)}
        <polygon points={pts(centre)} fill={INK} />
      </g>
      <circle cx="32" cy="32" r="26" fill="none" />
    </Svg>
  );
}
export function Basketball(p: P) {
  return (
    <Svg {...p}>
      <circle cx="32" cy="32" r="26" fill={C.orange} />
      <g fill="none" strokeWidth="2.2"><path d="M6 32H58M32 6V58" /><path d="M12 13Q27 32 12 51M52 13Q37 32 52 51" /></g>
      <path d="M15 17Q19 12 24 10" fill="none" stroke="#fff" strokeWidth="3" opacity=".45" />
    </Svg>
  );
}
export function Volleyball(p: P) {
  const id = useId();
  return (
    <Svg {...p}>
      <defs><clipPath id={id}><circle cx="32" cy="32" r="26" /></clipPath></defs>
      <circle cx="32" cy="32" r="26" fill="#fff" />
      <g clipPath={`url(#${id})`} fill="none">
        <path d="M-2 22 Q30 44 66 14" stroke={C.gold} strokeWidth="11" strokeLinecap="butt" />
        <path d="M-2 46 Q28 66 66 36" stroke={C.blue} strokeWidth="11" strokeLinecap="butt" />
        <path d="M18 -2 Q40 20 24 66" stroke={C.blue} strokeWidth="9" strokeLinecap="butt" opacity=".0" />
        <path d="M-2 22 Q30 44 66 14M-2 46 Q28 66 66 36" stroke={INK} strokeWidth="1.6" transform="translate(0 -5.5)" />
        <path d="M-2 22 Q30 44 66 14M-2 46 Q28 66 66 36" stroke={INK} strokeWidth="1.6" transform="translate(0 5.5)" />
      </g>
      <circle cx="32" cy="32" r="26" fill="none" />
    </Svg>
  );
}
export function TennisBall(p: P) {
  const id = useId();
  return (
    <Svg {...p}>
      <defs><clipPath id={id}><circle cx="32" cy="32" r="26" /></clipPath></defs>
      <circle cx="32" cy="32" r="26" fill={C.lime} />
      <g clipPath={`url(#${id})`} fill="none" stroke="#fff" strokeWidth="4"><path d="M6 10 Q26 32 6 54" /><path d="M58 10 Q38 32 58 54" /></g>
      <circle cx="32" cy="32" r="26" fill="none" />
    </Svg>
  );
}
export function Shuttlecock(p: P) {
  return (
    <Svg {...p}>
      <path d="M24 46 L7 9 Q32 -1 57 9 L40 46 Z" fill="#fff" />
      <path d="M27 46 L20 7M32 46 V4M37 46 L44 7" strokeWidth="1.6" fill="none" />
      <path d="M12 21 Q32 13 52 21" strokeWidth="2" fill="none" />
      <path d="M22 46 H42 Q42 60 32 60 Q22 60 22 46Z" fill={C.wood} />
      <path d="M22.5 51 H41.5" strokeWidth="2.4" stroke={C.pink} fill="none" />
    </Svg>
  );
}
export function BadmintonRacket(p: P) {
  const id = useId();
  const v = [20, 24, 28, 32, 36, 40, 44];
  return (
    <Svg {...p}>
      <defs><clipPath id={id}><ellipse cx="32" cy="21" rx="13" ry="16" /></clipPath></defs>
      <rect x="29.5" y="38" width="5" height="14" rx="1.5" fill={C.grey} />
      <path d="M24 33 L31 42M40 33 L33 42" fill="none" />
      <rect x="27.5" y="49" width="9" height="13" rx="3.5" fill={C.teal} />
      <path d="M27.5 54H36.5M27.5 58H36.5" strokeWidth="1.5" fill="none" />
      <ellipse cx="32" cy="21" rx="13" ry="16" fill="#fff" fillOpacity=".5" />
      <g clipPath={`url(#${id})`} strokeWidth="1.2" fill="none">{v.map((x) => <line key={x} x1={x} y1="3" x2={x} y2="40" />)}{[8, 12, 16, 20, 24, 28, 32].map((y) => <line key={y} x1="17" y1={y} x2="47" y2={y} />)}</g>
      <ellipse cx="32" cy="21" rx="13" ry="16" fill="none" stroke={INK} strokeWidth="7.5" />
      <ellipse cx="32" cy="21" rx="13" ry="16" fill="none" stroke={C.red} strokeWidth="3.5" />
    </Svg>
  );
}
export function TableTennisPaddle(p: P) {
  return (
    <Svg {...p}>
      <g transform="rotate(-30 28 28)">
        <rect x="24.5" y="36" width="7" height="22" rx="3" fill={C.wood} />
        <circle cx="28" cy="24" r="17" fill={C.red} />
        <circle cx="28" cy="24" r="11" fill="none" strokeWidth="1.6" />
      </g>
      <circle cx="50" cy="48" r="7" fill="#fff" />
    </Svg>
  );
}
export function Trophy(p: P) {
  return (
    <Svg {...p}>
      <path d="M18 12H9Q7 28 21 31M46 12H55Q57 28 43 31" fill="none" strokeWidth="4" />
      <path d="M17 7H47V24Q47 38 32 41Q17 38 17 24Z" fill={C.gold} />
      <rect x="28.5" y="40" width="7" height="9" fill={C.gold} />
      <path d="M18 49H46V57Q46 59 44 59H20Q18 59 18 57Z" fill={C.pink} />
      <polygon points={pts([...poly(32, 23, 8.5), ...[]])} fill={C.cream} strokeWidth="2" />
      <path d="M22 12Q22 20 24 27" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".6" />
    </Svg>
  );
}
export function Medal(p: P) {
  return (
    <Svg {...p}>
      <path d="M16 3H29L37 29H24Z" fill={C.pink} /><path d="M48 3H35L27 29H40Z" fill={C.teal} />
      <circle cx="32" cy="42" r="17" fill={C.gold} />
      <circle cx="32" cy="42" r="11" fill="none" strokeWidth="1.8" />
      <polygon points={pts(poly(32, 42, 7.5))} fill={C.cream} strokeWidth="2" />
    </Svg>
  );
}
export function Whistle(p: P) {
  return (
    <Svg {...p}>
      <circle cx="49" cy="14" r="7" fill="none" strokeWidth="3.5" />
      <rect x="5" y="25" width="26" height="13" rx="4" fill={C.grey} />
      <circle cx="40" cy="40" r="17" fill={C.teal} />
      <circle cx="40" cy="40" r="6" fill={C.cream} strokeWidth="2.2" />
      <path d="M33 25 L47 25" strokeWidth="2.2" fill="none" />
      <path d="M12 25V38" strokeWidth="2" fill="none" />
    </Svg>
  );
}
export function Stopwatch(p: P) {
  return (
    <Svg {...p}>
      <rect x="27" y="3" width="10" height="8" rx="2" fill={C.grey} />
      <path d="M48 14 L53 9" strokeWidth="5" fill="none" />
      <circle cx="32" cy="37" r="23" fill={C.cream} />
      <path d="M32 37 V19 A18 18 0 0 1 50 37Z" fill={C.gold} strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="32" y1="17.5" x2="32" y2={i % 3 ? 20 : 22} transform={`rotate(${i * 30} 32 37)`} strokeWidth="2" />)}
      <path d="M32 37 L42 29" strokeWidth="3" fill="none" /><circle cx="32" cy="37" r="3" fill={C.red} strokeWidth="2" />
    </Svg>
  );
}
export function Sneaker(p: P) {
  return (
    <Svg {...p}>
      <path d="M5 44 V26 Q5 22 9 22 H19 L25 32 Q38 34 49 40 Q60 43 60 49 V50 H5Z" fill={C.pink} />
      <path d="M3 50 H61 V54 Q61 59 56 59 H8 Q3 59 3 54Z" fill="#fff" />
      <path d="M5 46 Q30 44 58 46" fill="none" stroke={C.gold} strokeWidth="3" />
      <path d="M21 27 L25 23M26 31 L30 27M31 34 L35 30" fill="none" stroke={C.cream} strokeWidth="2.2" />
      <path d="M44 41 Q50 41 52 46" fill="none" strokeWidth="2" />
    </Svg>
  );
}
export function Lotus(p: P) {
  const petal = (rot: number, fill: string, len = 34) => <path d={`M32 ${46 - len} Q43 ${46 - len / 2} 32 46 Q21 ${46 - len / 2} 32 ${46 - len}Z`} transform={`rotate(${rot} 32 46)`} fill={fill} />;
  return (
    <Svg {...p}>
      {petal(-68, "#e0568a", 26)}{petal(68, "#e0568a", 26)}{petal(-36, "#ff7fae", 31)}{petal(36, "#ff7fae", 31)}{petal(0, "#ffc2d6", 35)}
      <path d="M5 52 Q18 45 32 52 Q46 59 59 52" fill="none" stroke={C.teal} strokeWidth="3.5" />
    </Svg>
  );
}
export function ChessRook(p: P) {
  return (
    <Svg {...p}>
      <path d="M16 58V51H48V58Z" fill={C.teal} />
      <path d="M21 51L23 25H41L43 51Z" fill={C.teal} />
      <path d="M17 25V9H25V15H29V9H35V15H39V9H47V25Z" fill={C.teal} />
      <path d="M26 32V44" stroke={C.cream} strokeWidth="2.2" fill="none" opacity=".7" />
    </Svg>
  );
}
export function ChessKnight(p: P) {
  return (
    <Svg {...p}>
      <path d="M17 58V51H49V58Z" fill={C.plum} />
      <path d="M21 51Q21 38 27 32Q17 31 11 24L17 12L22 16L24 7Q34 5 42 13Q52 24 50 51Z" fill={C.plum} />
      <circle cx="30" cy="17" r="2" fill={C.cream} stroke="none" />
      <path d="M36 14Q44 22 42 36" fill="none" stroke={C.cream} strokeWidth="2" opacity=".6" />
    </Svg>
  );
}
export function CarromCoin(p: P) {
  return (
    <Svg {...p}>
      <circle cx="32" cy="32" r="26" fill={C.cream} />
      <circle cx="32" cy="32" r="18" fill="none" stroke={C.red} strokeWidth="3.5" />
      <circle cx="32" cy="32" r="10" fill="none" strokeWidth="1.8" />
      <circle cx="32" cy="32" r="3.5" fill={INK} />
    </Svg>
  );
}
export function Dumbbell(p: P) {
  return (
    <Svg {...p}>
      <rect x="18" y="29" width="28" height="6" fill={C.grey} />
      <rect x="9" y="19" width="9" height="26" rx="3" fill={C.pink} /><rect x="46" y="19" width="9" height="26" rx="3" fill={C.pink} />
      <rect x="3" y="24" width="6" height="16" rx="2" fill={C.gold} /><rect x="55" y="24" width="6" height="16" rx="2" fill={C.gold} />
    </Svg>
  );
}
export function GameController(p: P) {
  return (
    <Svg {...p}>
      <path d="M14 21H50Q60 21 61 34L58 50Q56 57 49 52L43 44H21L15 52Q8 57 6 50L3 34Q4 21 14 21Z" fill={C.plum} />
      <path d="M17 27V37M12 32H22" stroke={C.cream} strokeWidth="3.5" fill="none" />
      <circle cx="45" cy="29" r="3" fill={C.gold} strokeWidth="2" /><circle cx="51" cy="35" r="3" fill={C.red} strokeWidth="2" />
    </Svg>
  );
}
export function KabaddiMat(p: P) {
  return (
    <Svg {...p}>
      <rect x="5" y="14" width="54" height="36" rx="4" fill={C.gold} />
      <path d="M32 14V50" fill="none" /><circle cx="32" cy="32" r="8" fill="none" /><path d="M18 14V50M46 14V50" strokeWidth="1.8" fill="none" />
    </Svg>
  );
}
export const Pennant = (p: P) => <Svg {...p}><path d="M10 6V58" fill="none" strokeWidth="4" /><path d="M12 8L56 22L12 38Z" fill={C.pink} /><circle cx="26" cy="22" r="3.5" fill={C.cream} strokeWidth="2" /></Svg>;

/* Decorative, non-sport motifs used in patterns */
export const Paisley = ({ fill = C.pink, ...p }: P & { fill?: string }) => (
  <Svg {...p}>
    <path d="M13 49C5 37 11 20 27 13C39 8 50 9 57 3C55 13 51 22 53 34C55 48 43 60 29 58C22 57 16 54 13 49Z" fill={fill} />
    <path d="M22 46C17 38 22 27 32 23C40 20 46 21 48 17C47 26 46 33 47 40C48 49 38 53 30 51" fill="none" stroke={C.cream} strokeWidth="2.2" />
    <circle cx="30" cy="40" r="3" fill={C.cream} strokeWidth="1.6" />
  </Svg>
);
export function Leaf({ fill = C.teal, ...p }: P & { fill?: string }) {
  const id = useId();
  const d = "M60 4C108 40 118 130 60 236C2 130 12 40 60 4Z";
  return (
    <svg viewBox="0 0 120 240" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round" stroke={INK} strokeWidth="3" {...p}>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <path d={d} fill={fill} />
      <g clipPath={`url(#${id})`} fill="none" strokeWidth="2">
        <path d="M60 10V232" strokeWidth="3" />
        {[44, 76, 108, 140, 172, 204].map((y) => <g key={y}><path d={`M60 ${y} Q90 ${y - 4} 112 ${y - 34}`} /><path d={`M60 ${y} Q30 ${y - 4} 8 ${y - 34}`} /></g>)}
      </g>
      <path d={d} fill="none" />
    </svg>
  );
}

export const icons = { CricketBall, CricketBat, Stumps, Football, Basketball, Volleyball, TennisBall, Shuttlecock, BadmintonRacket, TableTennisPaddle, Trophy, Medal, Whistle, Stopwatch, Sneaker, Lotus, ChessRook, ChessKnight, CarromCoin, Dumbbell, GameController, KabaddiMat };
export const iconList = Object.values(icons);
/* Names used by earlier components */
export const Bat = CricketBat, Knight = ChessKnight, Yogi = Lotus;
