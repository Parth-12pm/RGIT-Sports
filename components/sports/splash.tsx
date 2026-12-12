"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Basketball, CricketBall, Football, Shuttlecock, TennisBall } from "./icons";
import { SportsMandala } from "./mandala";

const DURATION = 3200; // ms. All animation is CSS, so it plays from the first paint, before JavaScript loads.

/** Loading screen on every full page load. Click, tap, or press Escape to skip. */
export function Splash({ name, logo, tagline = "Poore josh se, khelo RGIT!" }: { name: string; logo: string; tagline?: string }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), DURATION + 700);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setShow(false);
    window.addEventListener("keydown", esc);
    return () => { clearTimeout(t); window.removeEventListener("keydown", esc); };
  }, []);
  if (!show) return null;
  return (
    <div role="status" aria-label="Loading" className="splash splash-out fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#190a24] px-6 text-[#fcefd9]" style={{ ["--ink" as string]: "#2a1033" }}>
      <div aria-hidden className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_1px_1px,#ffbe2e_1.5px,transparent_0)_0_0/24px_24px]" />
      <div aria-hidden className="splash-spin absolute size-[min(140vw,56rem)] opacity-[0.22]"><SportsMandala className="size-full" /></div>
      <div className="relative flex flex-col items-center gap-5 text-center">
        <div className="splash-pop flex size-36 items-center justify-center rounded-full bg-white shadow-[8px_8px_0_#ffbe2e] sm:size-44">
          {logo ? <Image src={logo} alt="" width={128} height={128} priority /> : <Football className="size-24" />}
        </div>
        <h1 aria-label={name} className="font-display text-4xl sm:text-6xl">
          {name.split("").map((c, i) => <span aria-hidden key={i} className="splash-letter inline-block whitespace-pre" style={{ animationDelay: `${0.35 + i * 0.04}s` }}>{c}</span>)}
        </h1>
        <p className="splash-fade font-display text-xl text-[#ffbe2e] sm:text-2xl" style={{ animationDelay: "1.2s" }}>{tagline}</p>
        <div aria-hidden className="flex items-end gap-5 pt-16 sm:gap-8">
          {[CricketBall, Football, Shuttlecock, Basketball, TennisBall].map((Icon, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bounce-ball" style={{ animationDelay: `${i * 0.14}s` }}><Icon className="size-11 sm:size-14" /></div>
              <div className="mt-1 h-2 w-9 rounded-full bg-black/50" />
            </div>
          ))}
        </div>
        <div aria-hidden className="h-3 w-64 overflow-hidden rounded-full border-2 border-[#fcefd9]/60 sm:w-80"><div className="splash-bar h-full origin-left rounded-full bg-gradient-to-r from-[#ff5c95] via-[#ffbe2e] to-[#4fd1c5]" /></div>
        <button type="button" onClick={() => setShow(false)} className="cursor-pointer rounded-full border-2 border-[#ffbe2e] px-5 py-1.5 text-sm font-semibold text-[#ffbe2e] hover:bg-[#ffbe2e] hover:text-[#2a1033]">Skip</button>
      </div>
    </div>
  );
}
