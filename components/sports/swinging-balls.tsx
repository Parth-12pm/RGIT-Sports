"use client";
import { animate, motion, useMotionValue } from "motion/react";
import { useRef } from "react";
import { Basketball, CricketBall, Football, TennisBall } from "./icons";

const balls = [
  { Icon: CricketBall, len: 70, label: "cricket" }, { Icon: Football, len: 110, label: "football" },
  { Icon: Basketball, len: 85, label: "basketball" }, { Icon: TennisBall, len: 120, label: "tennis" },
];
const LIMIT = 70;

/** Drag a ball sideways and let go: it swings like a pendulum. Arrow keys or Enter also swing it. */
function Pendulum({ ball }: { ball: (typeof balls)[number] }) {
  const angle = useMotionValue(0);
  const dragging = useRef(false);
  const pivot = useRef<HTMLDivElement>(null);
  const release = (from = angle.get()) => { void animate(angle, 0, { type: "spring", stiffness: 28, damping: 1.6, mass: 1, velocity: -from * 2 }); };
  const move = (e: React.PointerEvent) => {
    if (!dragging.current || !pivot.current) return;
    const r = pivot.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = Math.max(30, e.clientY - r.top);
    angle.set(Math.max(-LIMIT, Math.min(LIMIT, (Math.atan2(dx, dy) * 180) / Math.PI)));
  };
  return (
    <div ref={pivot} className="flex flex-1 justify-center self-start">
      <motion.div style={{ rotate: angle, originY: 0, touchAction: "none" }} className="flex cursor-grab flex-col items-center active:cursor-grabbing"
        role="button" tabIndex={0} aria-label={`Drag or press Enter to swing the ${ball.label} ball`}
        onPointerDown={(e) => { dragging.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); angle.stop(); }}
        onPointerMove={move}
        onPointerUp={() => { dragging.current = false; release(); }} onPointerCancel={() => { dragging.current = false; release(); }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); angle.set(e.key === "ArrowLeft" ? -40 : 40); release(); } }}>
        <span className="w-0.5 bg-foreground/50" style={{ height: ball.len }} />
        <ball.Icon className="size-12 select-none drop-shadow-md sm:size-16" />
      </motion.div>
    </div>
  );
}
export function SwingingBalls() {
  return (
    <div className="relative">
      <div className="truck-band rounded-full" />
      <div className="flex h-52 justify-around">{balls.map((b) => <Pendulum key={b.label} ball={b} />)}</div>
      <p className="pb-2 text-center text-sm font-semibold text-muted-foreground">Drag a ball sideways and let go</p>
    </div>
  );
}
