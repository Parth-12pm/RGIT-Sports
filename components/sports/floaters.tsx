"use client";
import { useReducedMotion } from "@/lib/motion";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect } from "react";
import { BadmintonRacket, Bat, CricketBall, Football, Knight, Medal, Shuttlecock, Sneaker, TennisBall, Trophy, Whistle, Yogi } from "./icons";

const items = [
  { Icon: CricketBall, pos: "left-[3%] top-[16%]", depth: 28, drift: -220 },
  { Icon: Shuttlecock, pos: "right-[4%] top-[12%]", depth: -34, drift: 260 },
  { Icon: Football, pos: "right-[2%] top-[58%]", depth: 18, drift: -160 },
  { Icon: Bat, pos: "left-[2%] top-[66%]", depth: -22, drift: 120 },
  { Icon: Knight, pos: "left-[46%] top-[6%]", depth: 14, drift: -90 },
  { Icon: TennisBall, pos: "left-[38%] top-[90%]", depth: -16, drift: -300 },
  { Icon: Yogi, pos: "right-[40%] top-[82%]", depth: 20, drift: 90 },
  { Icon: Trophy, pos: "left-[12%] top-[88%]", depth: 24, drift: -140 },
  { Icon: BadmintonRacket, pos: "right-[12%] top-[84%]", depth: -26, drift: 200 },
  { Icon: Whistle, pos: "left-[22%] top-[6%]", depth: -18, drift: 150 },
  { Icon: Sneaker, pos: "right-[22%] top-[4%]", depth: 22, drift: -110 },
  { Icon: Medal, pos: "left-[1%] top-[40%]", depth: 16, drift: 180 },
];
function Floater({ item, mx, my, scroll }: { item: (typeof items)[number]; mx: MotionValue<number>; my: MotionValue<number>; scroll: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * item.depth);
  const parallax = useTransform(scroll, [0, 1200], [0, item.drift]);
  const y = useTransform(() => my.get() * item.depth + parallax.get());
  const rotate = useTransform(scroll, [0, 1200], [0, item.drift]);
  return (
    <motion.div className={`absolute ${item.pos}`} style={{ x, y }}>
      <motion.div style={{ rotate }}><item.Icon className="size-8 opacity-60 sm:size-12 lg:opacity-100" /></motion.div>
    </motion.div>
  );
}
/** Sports icons that follow the cursor and drift on scroll. */
export function Floaters() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0), rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 }), my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => { rawX.set((e.clientX / window.innerWidth - 0.5) * 2); rawY.set((e.clientY / window.innerHeight - 0.5) * 2); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, rawX, rawY]);
  return <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">{items.map((item, i) => <Floater key={i} item={item} mx={mx} my={my} scroll={scrollY} />)}</div>;
}
