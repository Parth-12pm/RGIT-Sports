import { Football } from "./icons";
import { BadmintonRacket } from "./icons";
import { PatternOverlay, Halo } from "./ornaments";

/* Flat, outlined people. Every body part is a hand-shaped outline (limbs taper, hands have a thumb,
   shoes are sneaker shapes), not stacked primitives. Fictional characters for scenes, plus neutral
   placeholder avatars for team members who have not uploaded a photo. */
const INK = "var(--ink, #2a1033)";
export type Hair = "crop" | "bun" | "long" | "braid" | "curly" | "bald" | "cap";
export type Pose = "stand" | "bat" | "racket" | "ball" | "wave" | "yoga";
export type Spec = {
  skin: string; hair: Hair; hairColor: string; glasses?: boolean; beard?: boolean; moustache?: boolean;
  top: "jersey" | "tee" | "kurta"; topColor: string; trim?: string; numeral?: string;
  bottom: "shorts" | "pants"; bottomColor: string; pose?: Pose; capColor?: string;
};
type Pt = [number, number];

/** A smooth tapering limb: Catmull-Rom centre line with a width at every control point and a rounded tip. */
function ribbon(pts: Pt[], widths: number[], roundEnd = true): string {
  const P = [pts[0]!, ...pts, pts[pts.length - 1]!];
  const s: { x: number; y: number; w: number }[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [P[i]!, P[i + 1]!, P[i + 2]!, P[i + 3]!];
    for (let k = 0; k < 8; k++) {
      const t = k / 8, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      s.push({ x: f(p0[0], p1[0], p2[0], p3[0]), y: f(p0[1], p1[1], p2[1], p3[1]), w: widths[i]! + (widths[i + 1]! - widths[i]!) * t });
    }
  }
  const e = pts[pts.length - 1]!;
  s.push({ x: e[0], y: e[1], w: widths[widths.length - 1]! });
  const L: Pt[] = [], R: Pt[] = [];
  s.forEach((q, i) => {
    const a = s[Math.max(0, i - 1)]!, b = s[Math.min(s.length - 1, i + 1)]!;
    let tx = b.x - a.x, ty = b.y - a.y; const len = Math.hypot(tx, ty) || 1; tx /= len; ty /= len;
    L.push([q.x - ty * q.w / 2, q.y + tx * q.w / 2]); R.push([q.x + ty * q.w / 2, q.y - tx * q.w / 2]);
  });
  const cap: Pt[] = [];
  if (roundEnd) {
    const q = s[s.length - 1]!, a = s[s.length - 2]!;
    let tx = q.x - a.x, ty = q.y - a.y; const len = Math.hypot(tx, ty) || 1; tx /= len; ty /= len;
    for (let k = 1; k < 6; k++) { const th = (Math.PI * k) / 6, r = q.w / 2; cap.push([q.x - ty * Math.cos(th) * r + tx * Math.sin(th) * r * 0.9, q.y + tx * Math.cos(th) * r + ty * Math.sin(th) * r * 0.9]); }
  }
  return "M" + [...L, ...cap, ...R.reverse()].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";
}
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const mirror = (c: Pt[]): Pt[] => c.map(([x, y]) => [120 - x, y]);
const stroke = { stroke: INK, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const shade = "rgba(42,16,51,.14)";

/* arm centre lines (viewer's right arm); the left arm is mirrored unless a pose overrides it */
const ARMS: Record<Pose, Pt[]> = {
  stand: [[86, 86], [93, 114], [97, 139], [99, 151], [100, 159]],
  bat: [[86, 86], [96, 112], [93, 134], [91, 143], [91, 150]],
  racket: [[86, 86], [104, 100], [106, 80], [106, 69], [106, 62]],
  wave: [[86, 86], [104, 92], [108, 72], [110, 62], [110, 55]],
  ball: [[86, 86], [93, 114], [97, 139], [99, 151], [100, 159]],
  yoga: [[86, 86], [99, 120], [92, 150], [88, 161], [86, 168]],
};
const LEFT_BALL: Pt[] = [[34, 86], [24, 112], [28, 134], [31, 144], [33, 151]];
const ARM_W = [18, 13.5, 9, 11.5, 7.5];

function Arm({ chain, skin, sleeve, trim, long }: { chain: Pt[]; skin: string; sleeve: string; trim: string; long: boolean }) {
  const [s, e, , p, t] = chain as [Pt, Pt, Pt, Pt, Pt];
  const f = long ? 0.85 : 0.55;
  const cuff = lerp(s, e, f), band = lerp(s, e, f - 0.12);
  const dx = t[0] - p[0], dy = t[1] - p[1], len = Math.hypot(dx, dy) || 1;
  // thumb sticks out from the palm
  const side = chain[0]![0] > 60 ? 1 : -1;
  const thumb = ribbon([[p[0] - (dy / len) * 3 * side, p[1] + (dx / len) * 3 * side], [p[0] - (dy / len) * 8 * side + dx / len * 3, p[1] + (dx / len) * 8 * side + dy / len * 3]], [5, 4]);
  return (
    <g {...stroke} strokeWidth="2.5">
      <path d={thumb} fill={skin} />
      <path d={ribbon(chain, ARM_W)} fill={skin} />
      <path d={ribbon([s, cuff], [20, 17], false)} fill={sleeve} />
      <path d={ribbon([band, cuff], [17.5, 17], false)} fill={trim} strokeWidth="0" />
      <path d={ribbon([s, cuff], [20, 17], false)} fill="none" />
    </g>
  );
}
function Shoe({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined} {...stroke} strokeWidth="2.5">
      <path d={`M${x + 8} 224 C${x + 8} 232 ${x + 7} 237 ${x + 3} 240 C${x - 4} 241 ${x - 14} 241 ${x - 20} 244 C${x - 23} 246 ${x - 22} 252 ${x - 16} 252 L${x + 12} 252 C${x + 16} 252 ${x + 16} 246 ${x + 14} 242 C${x + 12} 236 ${x + 12} 230 ${x + 12} 224Z`} fill="#fff" />
      <path d={`M${x - 21} 247 L${x + 15} 247`} fill="none" stroke="#a8104f" strokeWidth="3" />
      <path d={`M${x + 1} 232 L${x + 6} 235 M${x - 3} 235 L${x + 2} 238`} fill="none" strokeWidth="1.8" />
    </g>
  );
}

export function Character({ spec, className, bust = false }: { spec: Spec; className?: string; bust?: boolean }) {
  const { skin, hair, hairColor, top, topColor, bottomColor } = spec;
  const trim = spec.trim ?? "#fff3d6";
  const pose = spec.pose ?? "stand";
  const yoga = pose === "yoga";
  const long = top === "kurta";
  const hem = long ? 176 : 154;
  const rArm = ARMS[pose];
  const lArm = pose === "ball" ? LEFT_BALL : mirror(ARMS[yoga ? "yoga" : "stand"]);
  const shorts = spec.bottom === "shorts" && !long;

  return (
    <svg viewBox={bust ? "6 -2 108 132" : "-12 -34 144 290"} preserveAspectRatio={bust ? "xMidYMin slice" : undefined} aria-hidden="true" className={className}>
      {hair === "long" && <path d="M37 46 C31 24 43 9 60 9 C77 9 89 24 83 46 C86 64 91 82 88 98 C81 104 73 101 70 93 L50 93 C47 101 39 104 32 98 C29 82 34 64 37 46Z" fill={hairColor} {...stroke} strokeWidth="2.5" />}

      {/* legs */}
      {yoga ? (
        <g {...stroke} strokeWidth="2.5" fill={bottomColor}>
          <path d={ribbon([[50, 152], [28, 166], [50, 178], [66, 180]], [24, 20, 17, 12])} />
          <path d={ribbon([[70, 152], [92, 166], [70, 178], [54, 180]], [24, 20, 17, 12])} />
          <path d="M58 176 C60 172 66 172 68 177 C69 182 65 186 61 186 C57 186 55 181 58 176Z" fill={skin} />
        </g>
      ) : (
        <>
          <g {...stroke} strokeWidth="2.5">
            {shorts ? (
              <>
                <path d={ribbon([[46, 176], [45, 202], [44, 226]], [15, 12.5, 10.5], false)} fill={skin} /><path d={ribbon([[74, 176], [75, 202], [76, 226]], [15, 12.5, 10.5], false)} fill={skin} />
                <path d={ribbon([[47, 148], [46, 186]], [27, 25], false)} fill={bottomColor} /><path d={ribbon([[73, 148], [74, 186]], [27, 25], false)} fill={bottomColor} />
              </>
            ) : (
              <>
                <path d={ribbon([[47, 148], [46, 190], [44, 226]], [27, 22, 18], false)} fill={bottomColor} /><path d={ribbon([[73, 148], [74, 190], [76, 226]], [27, 22, 18], false)} fill={bottomColor} />
                <path d="M35 222 C41 225 47 225 53 222M67 222 C73 225 79 225 85 222" fill="none" stroke={trim} strokeWidth="3" opacity=".9" />
              </>
            )}
          </g>
          <Shoe x={44} /><Shoe x={76} flip />
        </>
      )}
      {pose === "ball" && <Football x={84} y={218} width={34} height={34} />}
      {pose === "bat" && (
        <g {...stroke} strokeWidth="2.5" transform="rotate(-5 92 190)">
          <path d="M87 150 C86 170 85 200 84 222 C84 232 100 232 100 222 C99 200 98 170 97 150Z" fill="#f0b968" />
          <path d="M91 118 C90 130 90 142 90 152 L95 152 C96 142 96 130 95 118Z" fill="#0b6b68" />
          <path d="M92 160 V226" fill="none" strokeWidth="1.6" />
        </g>
      )}

      {/* neck + torso */}
      <path d="M52 62 C52 70 51 74 48 78 L72 78 C69 74 68 70 68 62Z" fill={skin} {...stroke} strokeWidth="2.5" />
      <path d="M53 72 C58 78 62 78 67 72 L68 66 C63 72 57 72 52 66Z" fill={shade} />
      <path d={`M29 86 C30 77 38 72 50 70 C56 78 64 78 70 70 C82 72 90 77 91 86 C92 104 88 128 ${long ? 90 : 87} ${hem} C76 ${hem + 6} 44 ${hem + 6} ${long ? 30 : 33} ${hem} C31 128 28 104 29 86Z`} fill={topColor} {...stroke} strokeWidth="2.5" />
      <path d={`M75 84 C82 104 84 132 ${long ? 86 : 84} ${hem - 2} C80 ${hem + 1} 76 ${hem + 2} 72 ${hem + 3} C77 130 77 104 75 84Z`} fill={shade} />
      {top === "jersey" && (
        <>
          <path d="M49 70 L60 87 L71 70" fill={skin} {...stroke} strokeWidth="2.5" />
          <path d="M48 69 L60 89 L72 69" fill="none" stroke={trim} strokeWidth="3.4" strokeLinejoin="round" />
          <path d={`M35 ${hem - 6} C33 130 32 108 33 92M85 ${hem - 6} C87 130 88 108 87 92`} fill="none" stroke={trim} strokeWidth="3" opacity=".9" />
          {spec.numeral && <text x="60" y="134" textAnchor="middle" fontSize="27" fill={trim} stroke={INK} strokeWidth="1.2" paintOrder="stroke" style={{ fontFamily: "var(--font-display), serif" }}>{spec.numeral}</text>}
        </>
      )}
      {top === "tee" && <path d="M49 70 C55 82 65 82 71 70" fill={skin} {...stroke} strokeWidth="2.5" />}
      {top === "kurta" && (
        <>
          <path d="M49 70 C55 82 65 82 71 70 M60 82 V116" fill="none" {...stroke} strokeWidth="2.5" />
          {[94, 104, 114].map((y) => <path key={y} d={`M58.4 ${y} h3.2`} stroke={trim} strokeWidth="3" strokeLinecap="round" />)}
          <path d={`M32 ${hem - 3} C48 ${hem + 6} 72 ${hem + 6} 88 ${hem - 3}`} fill="none" stroke={trim} strokeWidth="3" opacity=".9" />
        </>
      )}

      <Arm chain={lArm} skin={skin} sleeve={topColor} trim={trim} long={long} />
      <Arm chain={rArm} skin={skin} sleeve={topColor} trim={trim} long={long} />
      {pose === "racket" && <BadmintonRacket x={74} y={-30} width={72} height={72} transform="rotate(22 108 66)" />}

      {/* head */}
      <g {...stroke} strokeWidth="2.5">
        <path d="M41 41 C34 40 33 51 40 55Z" fill={skin} /><path d="M79 41 C86 40 87 51 80 55Z" fill={skin} />
        <path d="M60 19 C73 19 80 29 80 42 C80 50 78 56 74 62 C70 68 65 71 60 71 C55 71 50 68 46 62 C42 56 40 50 40 42 C40 29 47 19 60 19Z" fill={skin} />
      </g>
      {spec.beard && <path d="M41 50 C42 66 48 74 60 74 C72 74 78 66 79 50 C74 62 68 64 60 64 C52 64 46 62 41 50Z" fill={hairColor} {...stroke} strokeWidth="2.5" />}

      {hair !== "bald" && hair !== "cap" && <path d="M39 44 C35 25 46 13 60 13 C74 13 85 25 81 44 C79 35 75 30 68 28 C62 34 50 34 44 30 C41 34 40 38 39 44Z" fill={hairColor} {...stroke} strokeWidth="2.5" />}
      {hair === "bun" && <path d="M50 16 C46 7 54 0 62 2 C70 4 72 12 68 17 C63 14 56 14 50 16Z" fill={hairColor} {...stroke} strokeWidth="2.5" />}
      {hair === "curly" && <path d="M37 46 C28 42 29 28 38 27 C36 15 48 7 55 14 C59 5 71 6 73 14 C82 10 92 20 85 29 C93 33 91 45 83 46 C81 36 74 29 60 29 C46 29 39 36 37 46Z" fill={hairColor} {...stroke} strokeWidth="2.5" />}
      {hair === "braid" && <path d={ribbon([[80, 40], [89, 62], [85, 86], [87, 108]], [10, 10, 8.5, 5.5])} fill={hairColor} {...stroke} strokeWidth="2.5" />}
      {hair === "cap" && (
        <g {...stroke} strokeWidth="2.5" fill={spec.capColor ?? topColor}>
          <path d="M39 40 C37 21 47 12 60 12 C73 12 83 21 81 40 C72 35 48 35 39 40Z" />
          <path d="M58 37 C72 31 90 33 99 44 C91 50 72 48 58 44Z" />
          <path d="M60 12 C58 8 62 8 60 12" fill="none" />
        </g>
      )}

      {/* face */}
      <path d="M43 53 C45 51 49 51 50 54 C48 57 44 57 43 53Z M70 54 C71 51 75 51 77 53 C76 57 72 57 70 54Z" fill="#ff6f9f" opacity=".3" />
      <path d="M46 38 C49 35 53 35 56 38 M64 38 C67 35 71 35 74 38" fill="none" {...stroke} strokeWidth="2.2" />
      <path d="M46 46 C48 42 53 42 56 46 C53 49 48 49 46 46Z M64 46 C67 42 72 42 74 46 C72 49 67 49 64 46Z" fill={INK} stroke="none" />
      <path d="M60 48 C58 54 58 56 62 56" fill="none" {...stroke} strokeWidth="1.8" opacity=".65" />
      {spec.moustache && <path d="M49 58 C54 52 59 55 60 57 C61 55 66 52 71 58 C66 60 62 59 60 58 C58 59 54 60 49 58Z" fill={hairColor} {...stroke} strokeWidth="1.8" />}
      <path d="M53 61 C57 66 63 66 67 61" fill="none" {...stroke} strokeWidth="2.3" />
      {spec.glasses && (
        <g fill="#fff" fillOpacity=".28" {...stroke} strokeWidth="2.2">
          <path d="M42 42 C48 40 54 40 58 42 C59 50 56 55 51 55 C46 55 42 50 42 42Z" /><path d="M78 42 C72 40 66 40 62 42 C61 50 64 55 69 55 C74 55 78 50 78 42Z" />
          <path d="M58 44 C59.5 43 60.5 43 62 44 M42 43 L39 41 M78 43 L81 41" fill="none" />
        </g>
      )}
    </svg>
  );
}

/* ---- Avatars for team members without a photo ---- */
const SKINS = ["#f3c9a5", "#e2a97d", "#c98c5e", "#a96d45", "#8a5434", "#6a3e27"];
const HAIR_COLORS = ["#1c1424", "#2b1b14", "#3d261a", "#1c1424", "#52331f"];
const HAIRS: Hair[] = ["crop", "bun", "long", "braid", "curly", "bald", "crop", "cap", "long"];
const TOPS = ["#a8104f", "#0b6b68", "#ffb000", "#4a3f8f", "#d62839", "#2f6fdb"];
const BGS = ["#ffcf5c", "#6fdc9f", "#ff8fbf", "#ff7a6b", "#a99bff", "#7fcdf5", "#f7a35c"];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const pick = <T,>(a: T[], h: number, shift: number) => a[(h >>> shift) % a.length]!;

/** A stable, neutral placeholder for a name. No attire tied to faith and no beards, so it is easy to swap for a photo. */
export function specFor(name: string): { spec: Spec; bg: string; pattern: number } {
  const h = hash(name);
  const topColor = pick(TOPS, h, 3);
  return {
    bg: pick(BGS, h, 7), pattern: (h >>> 17) % 4,
    spec: {
      skin: pick(SKINS, h, 1), hair: pick(HAIRS, h, 5), hairColor: pick(HAIR_COLORS, h, 9), glasses: (h >>> 11) % 4 === 0,
      top: "jersey", topColor, trim: topColor === "#ffb000" ? "#2a1033" : "#fff3d6",
      bottom: "shorts", bottomColor: "#2a1033", capColor: pick(TOPS, h, 15),
    },
  };
}

/** Head-and-shoulders portrait on a patterned, framed background (so it never reads as a plain grey slab). */
export function Avatar({ name, shape = "circle", className = "" }: { name: string; shape?: "arch" | "circle" | "fill"; className?: string }) {
  const { spec, bg, pattern } = specFor(name);
  const arch = shape === "arch", fill = shape === "fill";
  return (
    <span aria-hidden className={`relative block overflow-hidden ${fill ? "size-full" : arch ? "arch aspect-[4/5] w-full" : "aspect-square rounded-full"} ${className}`} style={{ background: bg, ["--ink" as string]: "#2a1033" }}>
      <PatternOverlay variant={pattern} />
      {(arch || fill) && <Halo className="absolute left-1/2 top-[14%] w-[92%] -translate-x-1/2" />}
      <span className={`absolute inset-x-0 bottom-0 ${fill ? "top-[22%]" : "top-[8%]"} block`}><Character spec={spec} bust className="absolute inset-0 size-full" /></span>
      {!fill && <span className={`pointer-events-none absolute inset-0 ${arch ? "arch" : "rounded-full"} shadow-[inset_0_0_0_3px_#fff3d6,inset_0_0_0_5px_#2a1033]`} />}
    </span>
  );
}
