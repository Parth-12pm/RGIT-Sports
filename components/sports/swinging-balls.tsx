"use client";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { Basketball, CricketBall, Football, TennisBall } from "./icons";

const balls = [
  { Icon: CricketBall, len: 70, label: "cricket" }, { Icon: Football, len: 110, label: "football" },
  { Icon: Basketball, len: 85, label: "basketball" }, { Icon: TennisBall, len: 120, label: "tennis" },
];
function Pendulum({ ball, i }: { ball: (typeof balls)[number]; i: number }) {
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  const swing = () => { if (!reduce) void controls.start({ rotate: [0, 34, -26, 18, -11, 5, 0] }, { duration: 2.8, ease: "easeInOut" }); };
  return (
    <motion.button type="button" aria-label={`Swing the ${ball.label} ball`} onViewportEnter={swing} onHoverStart={swing} onClick={swing}
      animate={controls} style={{ originY: 0 }} className="flex cursor-pointer flex-col items-center self-start" transition={{ delay: i * 0.1 }}>
      <span className="w-0.5 bg-foreground/50" style={{ height: ball.len }} />
      <ball.Icon className="size-12 drop-shadow-md sm:size-16" />
    </motion.button>
  );
}
export function SwingingBalls() {
  return (
    <div className="relative">
      <div className="truck-band rounded-full" />
      <div className="flex h-52 justify-around">{balls.map((b, i) => <Pendulum key={b.label} ball={b} i={i} />)}</div>
    </div>
  );
}
