"use client";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { CricketBall } from "./icons";

/** A ball that rolls along the bottom edge as the page scrolls. */
export function ScrollBall() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const left = useTransform(p, [0, 1], ["1%", "93%"]);
  const rotate = useTransform(p, [0, 1], [0, 2200]);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-30 hidden h-9 sm:block motion-reduce:hidden">
      <motion.div className="absolute bottom-1" style={{ left, rotate }}><CricketBall className="size-7 drop-shadow" /></motion.div>
    </div>
  );
}
