"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shuttlecock } from "./icons";

export function ShuttleDrop() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const [called, setCalled] = useState(0);
  return (
    <div ref={ref} className="flex flex-col items-center gap-4">
      <div className="relative h-72 w-full overflow-hidden rounded-[var(--radius)] bg-[#0b6b68]">
        <div className="absolute inset-x-0 bottom-0 h-20 border-t-4 border-white/90" />
        <div className="absolute bottom-0 left-1/2 h-20 w-1.5 -translate-x-1/2 bg-white" />
        <div className="absolute right-0 top-8 h-px w-full border-t-2 border-dashed border-white/30" />
        {seen && (
          <motion.div key={run} className="absolute left-[calc(50%-24px)] top-0"
            initial={reduce ? { y: 200 } : { x: -170, y: 40, rotate: -120 }}
            animate={reduce ? { y: 200 } : { x: [-170, -60, 0, 0], y: [40, -4, 120, 200], rotate: [-120, -50, 0, 0] }}
            transition={{ duration: 1.7, times: [0, 0.35, 0.65, 1], ease: "easeIn" }}
            onAnimationComplete={() => setCalled(run + 1)}>
            <Shuttlecock className="size-12" />
          </motion.div>
        )}
        <AnimatePresence>
          {called === run + 1 && (
            <motion.p role="status" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: -6 }} exit={{ opacity: 0 }}
              className="absolute right-4 top-6 rounded-xl bg-accent px-4 py-1 font-display text-3xl text-accent-foreground">On the line. IN!</motion.p>
          )}
        </AnimatePresence>
      </div>
      <Button variant="outline" size="sm" onClick={() => setRun((r) => r + 1)}>Replay the rally</Button>
    </div>
  );
}
