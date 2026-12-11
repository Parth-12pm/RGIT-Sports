"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { CricketBall, Football, Shuttlecock } from "./icons";
import { SportsMandala } from "./mandala";

const KEY = "rgit-splash";
const DURATION = 2000;

/** Shown once per browser session. Click, tap or Escape skips it. */
export function Splash({ name, logo }: { name: string; logo: string }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const close = () => { setShow(false); try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked */ } };

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem(KEY); } catch { /* storage blocked */ }
    if (seen) { setShow(false); return; }
    document.body.style.overflow = "hidden";
    const t = setTimeout(close, reduce ? 600 : DURATION);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => { clearTimeout(t); window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [reduce]);
  useEffect(() => { if (!show) document.body.style.overflow = ""; }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="splash" role="status" aria-label="Loading"
          className="splash splash-failsafe fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#190a24] px-6 text-[#fcefd9]"
          style={{ ["--ink" as string]: "#fcefd9" }} exit={{ y: "-100%" }} transition={{ duration: reduce ? 0.2 : 0.8, ease: [0.76, 0, 0.24, 1] }}>
          <div aria-hidden className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_1px_1px,#ffbe2e_1.5px,transparent_0)_0_0/24px_24px]" />
          <motion.div aria-hidden className="absolute size-[min(130vw,48rem)] opacity-40" style={{ ["--ink" as string]: "#2a1033" }} animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 24, ease: "linear", repeat: Infinity }}>
            <SportsMandala className="size-full" />
          </motion.div>

          <div className="relative flex flex-col items-center gap-6 text-center">
            <motion.div initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 140, damping: 14 }}
              className="flex size-28 items-center justify-center rounded-full bg-white shadow-[6px_6px_0_#ffbe2e] sm:size-32">
              {logo ? <Image src={logo} alt="" width={96} height={96} priority /> : null}
            </motion.div>

            <h1 aria-label={name} className="font-display text-3xl sm:text-5xl">
              {name.split("").map((c, i) => (
                <motion.span aria-hidden key={i} className="inline-block whitespace-pre" initial={reduce ? false : { y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.035, type: "spring", stiffness: 220, damping: 16 }}>{c}</motion.span>
              ))}
            </h1>

            <div aria-hidden className="relative flex h-28 w-44 items-end justify-around">
              {[CricketBall, Football, Shuttlecock].map((Icon, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="bounce-ball" style={{ animationDelay: `${i * 0.18}s` }}><Icon className="size-9" /></div>
                  <div className="mt-1 h-1.5 w-8 rounded-full bg-black/40" />
                </div>
              ))}
            </div>

            <div aria-hidden className="h-2 w-56 overflow-hidden rounded-full bg-white/15">
              <motion.div className="h-full origin-left rounded-full bg-gradient-to-r from-[#ff5c95] via-[#ffbe2e] to-[#4fd1c5]" initial={{ scaleX: reduce ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: (reduce ? 0.5 : DURATION - 300) / 1000, ease: "easeInOut" }} />
            </div>
            <button type="button" onClick={close} className="cursor-pointer rounded-full border-2 border-[#ffbe2e] px-5 py-1.5 text-sm font-semibold text-[#ffbe2e] hover:bg-[#ffbe2e] hover:text-[#2a1033]">Skip</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
