"use client";
/* Small motion-primitives style building blocks on top of `motion`. */
import { useReducedMotion } from "@/lib/motion";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { TitleOrnament } from "@/components/sports/ornaments";

export function InView({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  );
}
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useSpring(0), ry = useSpring(0), x = useMotionValue(50), y = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(220px circle at ${x}% ${y}%, color-mix(in srgb, var(--accent) 30%, transparent), transparent 70%)`;
  function move(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    rx.set((0.5 - py) * 8); ry.set((px - 0.5) * 8); x.set(px * 100); y.set(py * 100);
  }
  return (
    <motion.div className={cn("group relative h-full", className)} style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[var(--radius)] opacity-0 transition-opacity group-hover:opacity-100" style={{ background: glow }} />
    </motion.div>
  );
}
export function TextReveal({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <motion.span key={i} className="mr-[0.25em] inline-block" initial={{ opacity: 0, y: "0.6em", rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.1 + i * 0.09, type: "spring", stiffness: 160, damping: 14 }}>{w}</motion.span>
      ))}
    </span>
  );
}

export function SectionTitle({ children, eyebrow, motif = 0 }: { children: ReactNode; eyebrow?: string; motif?: number }) {
  return (
    <div className="mb-12 text-center">
      {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-secondary">{eyebrow}</p>}
      <motion.h2 className="text-3xl sm:text-5xl" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}>{children}</motion.h2>
      <motion.div initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.25 }}><TitleOrnament motif={motif} /></motion.div>
    </div>
  );
}
/** Moves against the scroll direction for a depth effect. */
export function Parallax({ children, distance = 50, className }: { children: ReactNode; distance?: number; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>{children}</motion.div>;
}
/** Rotates as the page scrolls. */
export function ScrollSpin({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 2000], [0, 240]);
  return <motion.div className={className} style={reduce ? undefined : { rotate }}>{children}</motion.div>;
}
