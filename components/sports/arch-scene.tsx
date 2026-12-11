"use client";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Character, type Spec } from "./characters";
import { CricketBall, Football, Leaf, Lotus, Shuttlecock, Trophy } from "./icons";
import { SportsMandala } from "./mandala";

const team: Spec[] = [
  { skin: "#8a5434", hair: "crop", hairColor: "#1c1424", moustache: true, top: "jersey", topColor: "#0b6b68", trim: "#fff3d6", numeral: "7", bottom: "pants", bottomColor: "#fff3d6", pose: "bat" },
  { skin: "#c98c5e", hair: "curly", hairColor: "#2b1b14", top: "jersey", topColor: "#a8104f", trim: "#ffb000", numeral: "10", bottom: "shorts", bottomColor: "#fff3d6", pose: "ball" },
  { skin: "#e2a97d", hair: "bun", hairColor: "#1c1424", glasses: true, top: "tee", topColor: "#ffb000", bottom: "shorts", bottomColor: "#4a3f8f", pose: "racket" },
];
const yogi: Spec = { skin: "#a96d45", hair: "bun", hairColor: "#1c1424", top: "tee", topColor: "#fff3d6", bottom: "pants", bottomColor: "#a8104f", pose: "yoga" };

const bob = (d: number, delay = 0) => ({ animate: { y: [0, -7, 0] }, transition: { duration: d, repeat: Infinity, ease: "easeInOut" as const, delay } });

/** A painted arch window: halo mandala, banana leaves and a small team of illustrated players. */
export function ArchScene({ scene = "team", className }: { scene?: "team" | "yoga"; className?: string }) {
  const reduce = useReducedMotion();
  const still = reduce ? { animate: undefined, transition: undefined } : null;
  const wrap = (d: number, delay?: number) => (still ?? bob(d, delay));
  const yoga = scene === "yoga";
  return (
    <figure className={cn("relative mx-auto w-full max-w-md p-6", className)} style={{ ["--ink" as string]: "#2a1033" }}>
      <div className="arch-frame relative aspect-[4/5] overflow-hidden" style={{ background: yoga ? "#19a79b" : "#e8407f" }}>
        <Leaf className="absolute -left-[7%] top-[24%] h-[62%] rotate-[26deg]" fill="#0b6b68" />
        <Leaf className="absolute -right-[9%] top-[14%] h-[58%] -rotate-[30deg]" fill={yoga ? "#128c7e" : "#18998b"} />
        <Leaf className="absolute left-[34%] -top-[10%] h-[34%] rotate-[8deg]" fill="#0b6b68" />
        <SportsMandala className="absolute left-1/2 top-[1%] w-[98%] -translate-x-1/2" centre={yoga ? "lotus" : "football"} />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[9%] bg-[#0b6b68]"><div className="checker h-2.5" /><div className="mt-1.5 border-t-[3px] border-dashed border-white/80" /></div>

        <div className="absolute inset-x-0 bottom-[5%] flex items-end justify-center">
          {yoga ? (
            <motion.div className="w-[68%]" {...wrap(4.5)}><Character spec={yogi} className="w-full" /></motion.div>
          ) : team.map((spec, i) => (
            <motion.div key={i} className={cn("shrink-0", i === 1 ? "z-10 w-[45%]" : "w-[40%]", i === 0 && "-mr-[6%]", i === 2 && "-ml-[6%]")} {...wrap(3 + i * 0.6, i * 0.4)}>
              <Character spec={spec} className="w-full" />
            </motion.div>
          ))}
        </div>
      </div>
      {/* stickers breaking out of the frame */}
      <motion.div className="absolute -left-1 top-[18%] w-14" {...(still ?? { animate: { y: [0, 14, 0], rotate: [0, -12, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } })}>{yoga ? <Lotus /> : <Shuttlecock />}</motion.div>
      <motion.div className="absolute -right-1 top-[34%] w-12" {...(still ?? { animate: { y: [0, -16, 0] }, transition: { duration: 1.6, repeat: Infinity, ease: "easeOut" } })}><CricketBall /></motion.div>
      <motion.div className="absolute -left-2 bottom-[16%] w-12" {...(still ?? { animate: { rotate: 360 }, transition: { duration: 8, repeat: Infinity, ease: "linear" } })}><Football /></motion.div>
      {!yoga && <motion.div className="absolute -right-2 bottom-[6%] w-14" {...(still ?? { animate: { rotate: [-6, 6, -6] }, transition: { duration: 3, repeat: Infinity, ease: "easeInOut" } })}><Trophy /></motion.div>}
    </figure>
  );
}
