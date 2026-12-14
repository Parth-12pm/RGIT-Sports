"use client";
import { useReducedMotion } from "@/lib/motion";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shuttlecock } from "./icons";

const LINE = 190; // px from the top of the court to the baseline
type Shot = { x: number; d: number; id: number }; // d = landing distance past the line (negative = inside)

/** Line-call game: watch the shuttle drop, then call it IN or OUT. */
export function ShuttleDrop() {
  const reduce = useReducedMotion();
  const [shot, setShot] = useState<Shot | null>(null);
  const [landed, setLanded] = useState(false);
  const [call, setCall] = useState<"in" | "out" | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });
  const counter = useRef(0);

  const serve = () => {
    let d = Math.round((Math.random() * 2 - 1) * 38);
    if (Math.abs(d) < 8) d = d < 0 ? -8 : 8;
    setShot({ x: Math.round((Math.random() * 2 - 1) * 110), d, id: ++counter.current });
    setLanded(false); setCall(null);
  };
  const answer = (c: "in" | "out") => {
    if (!shot || call) return;
    const truth = shot.d <= 0 ? "in" : "out";
    setCall(c);
    setScore((s) => ({ right: s.right + (c === truth ? 1 : 0), total: s.total + 1, streak: c === truth ? s.streak + 1 : 0 }));
  };
  const truth = shot ? (shot.d <= 0 ? "in" : "out") : null;
  const done = call && landed;
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="relative h-72 w-full overflow-hidden rounded-[var(--radius)] bg-[#0b6b68]">
        <div className="absolute inset-x-0 border-t-4 border-white" style={{ top: LINE }} />
        <div className="absolute inset-x-0 bottom-0 bg-black/20" style={{ top: LINE + 4 }} />
        <span className="absolute left-3 text-xs font-bold uppercase tracking-widest text-white/80" style={{ top: LINE - 22 }}>Inside</span>
        <span className="absolute left-3 text-xs font-bold uppercase tracking-widest text-white/80" style={{ top: LINE + 10 }}>Outside</span>
        {shot && (
          <motion.div key={shot.id} className="absolute left-[calc(50%-24px)]" style={{ top: 0 }}
            initial={reduce ? { x: shot.x, y: LINE + shot.d - 44 } : { x: shot.x - 150, y: -30, rotate: -100 }}
            animate={reduce ? { x: shot.x, y: LINE + shot.d - 44 } : { x: [shot.x - 150, shot.x - 50, shot.x, shot.x], y: [-30, -50, LINE * 0.45, LINE + shot.d - 44], rotate: [-100, -40, 0, 0] }}
            transition={{ duration: 1.9, times: [0, 0.3, 0.65, 1], ease: "easeIn" }}
            onAnimationComplete={() => setLanded(true)}>
            <Shuttlecock className="size-12" />
          </motion.div>
        )}
        <AnimatePresence>
          {done && (
            <motion.p role="status" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: -5 }} exit={{ opacity: 0 }}
              className={`absolute right-3 top-4 rounded-xl px-4 py-1 font-display text-2xl sm:text-3xl ${call === truth ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`}>
              {call === truth ? "Correct!" : "Not quite."} It was {truth?.toUpperCase()}.
            </motion.p>
          )}
        </AnimatePresence>
        {!shot && <p className="absolute inset-x-4 top-10 text-center font-display text-2xl text-white">Press Serve, then call the shuttle IN or OUT.</p>}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="accent" size="sm" onClick={serve} disabled={!!shot && !done}>{shot ? "Next serve" : "Serve"}</Button>
        <Button variant="outline" size="sm" onClick={() => answer("in")} disabled={!shot || !!call}>IN</Button>
        <Button variant="outline" size="sm" onClick={() => answer("out")} disabled={!shot || !!call}>OUT</Button>
      </div>
      <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">Score: {score.right} / {score.total} · Streak: {score.streak}</p>
    </div>
  );
}
