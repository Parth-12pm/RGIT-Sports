import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/* Shared flower parts: petal rings, dot rings, and the small spinning bloom used all over the site. */
const f = (n: number) => n.toFixed(1);
/** A ring of n petals pointing out, each with a centre vein. */
export function Ring({ n, r0, r1, w, fill, stroke, vein = true, off = 0, op = 1 }: { n: number; r0: number; r1: number; w: number; fill: string; stroke: string; vein?: boolean; off?: number; op?: number }) {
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
export function Dots({ n, r, size, fill }: { n: number; r: number; size: number; fill: string }) {
  return <g fill={fill}>{Array.from({ length: n }, (_, i) => { const a = (i * Math.PI * 2) / n; return <circle key={i} cx={f(Math.cos(a) * r)} cy={f(Math.sin(a) * r)} r={size} />; })}</g>;
}
const INK = "#2a1033";

/** Small spinning bloom with short rays and a soft shadow. Position it with className. */
export function MiniFlower({ className, style, tone = 0, spin = 1 }: { className?: string; style?: CSSProperties; tone?: number; spin?: number }) {
  const [a, b] = [["#ffcf5c", "#ff8fbf"], ["#ff8fbf", "#c9f0e4"], ["#c9f0e4", "#ffcf5c"], ["#e2dcff", "#ffb86b"]][tone % 4]!;
  return (
    <svg viewBox="-80 -80 160 160" aria-hidden className={cn("mini-flower pointer-events-none absolute", className)} style={style}>
      <g style={{ animation: `spin-rev ${22 * spin}s linear infinite`, transformOrigin: "0 0" }} stroke="#a8104f" strokeOpacity=".35" strokeWidth="1.6" strokeLinecap="round">
        {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 -58L0 -76" strokeDasharray={i % 2 ? "0.1 5" : "none"} transform={`rotate(${i * 22.5})`} />)}
      </g>
      <g style={{ animation: `spin-slow ${18 * spin}s linear infinite`, transformOrigin: "0 0" }}><Ring n={12} r0={22} r1={56} w={10} fill={a} stroke="#a8104f" /></g>
      <g style={{ animation: `spin-rev ${14 * spin}s linear infinite`, transformOrigin: "0 0" }}><Ring n={8} r0={12} r1={38} w={9} fill={b} stroke="#a8104f" off={11} /></g>
      <circle r="12" fill="#ffb000" stroke={INK} strokeWidth="1.4" />
      <Dots n={8} r={7} size={1.3} fill="#a8104f" />
    </svg>
  );
}
