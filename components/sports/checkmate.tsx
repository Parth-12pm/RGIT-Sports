"use client";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type Piece = { id: number; type: string; white: boolean; sq: string };
const back = "RNBQKBNR";
const glyph: Record<string, string> = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };
const start: Piece[] = [...back].flatMap((t, f) => {
  const file = "abcdefgh"[f]!;
  return [
    { id: f, type: t, white: true, sq: `${file}1` }, { id: 8 + f, type: "P", white: true, sq: `${file}2` },
    { id: 16 + f, type: "P", white: false, sq: `${file}7` }, { id: 24 + f, type: t, white: false, sq: `${file}8` },
  ];
});
// Scholar's mate
const moves: [string, string, string][] = [["e2", "e4", "e4"], ["e7", "e5", "e5"], ["f1", "c4", "Bc4"], ["b8", "c6", "Nc6"], ["d1", "h5", "Qh5"], ["g8", "f6", "Nf6"], ["h5", "f7", "Qxf7#"]];
const position = (n: number) => moves.slice(0, n).reduce((ps, [from, to]) => ps.filter((p) => p.sq !== to).map((p) => (p.sq === from ? { ...p, sq: to } : p)), start);

export function Checkmate() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const mate = step === moves.length;
  useEffect(() => {
    if (!seen || mate) return;
    const t = setTimeout(() => setStep(reduce ? moves.length : step + 1), reduce ? 0 : 850);
    return () => clearTimeout(t);
  }, [seen, step, mate, reduce]);
  return (
    <div ref={ref} className="flex w-full flex-col items-center gap-3">
      <div role="img" aria-label="Chess board playing Scholar's mate, ending in checkmate" className="painted relative aspect-square w-full max-w-80 overflow-hidden rounded-lg border-4 border-primary">
        <div className="grid size-full grid-cols-8">
          {Array.from({ length: 64 }, (_, i) => {
            const dark = (Math.floor(i / 8) + i) % 2 === 1;
            const king = mate && i === 4; // e8
            return <div key={i} className={king ? "bg-primary" : dark ? "bg-[#b9772f]" : "bg-[#ffe7bb]"} />;
          })}
        </div>
        {position(step).map((p) => (
          <motion.span key={p.id} initial={false} className="absolute flex size-[12.5%] items-center justify-center text-[clamp(1.3rem,6vw,1.9rem)] leading-none"
            animate={{ left: `${"abcdefgh".indexOf(p.sq[0]!) * 12.5}%`, top: `${(8 - Number(p.sq[1])) * 12.5}%` }}
            style={{ color: p.white ? "#fff" : "#2a1033", textShadow: p.white ? "0 0 2px #2a1033, 0 0 2px #2a1033" : "none" }}>
            {glyph[p.type]}{"︎"}
          </motion.span>
        ))}
        {mate && <motion.p initial={{ scale: 2.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-x-6 top-1/2 -translate-y-1/2 -rotate-6 rounded-xl bg-accent py-2 text-center font-display text-3xl text-accent-foreground">Checkmate!</motion.p>}
      </div>
      <p className="min-h-7 text-center text-sm font-semibold text-muted-foreground">{moves.slice(0, step).map((m) => m[2]).join("  ")}</p>
      <Button variant="outline" size="sm" onClick={() => setStep(0)}>Play again</Button>
    </div>
  );
}
