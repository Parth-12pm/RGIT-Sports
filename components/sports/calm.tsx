"use client";
import { useEffect, useState } from "react";

/** Footer switch that stops every animation on the site (adds html.calm). Remembered per browser. */
export function CalmToggle() {
  const [calm, setCalm] = useState(false);
  useEffect(() => {
    try { if (localStorage.getItem("rgit-calm") === "1") { document.documentElement.classList.add("calm"); setCalm(true); } } catch {}
  }, []);
  const flip = () => {
    const next = !calm;
    setCalm(next);
    document.documentElement.classList.toggle("calm", next);
    try { localStorage.setItem("rgit-calm", next ? "1" : "0"); } catch {}
  };
  return (
    <button type="button" onClick={flip} aria-pressed={calm} className="cursor-pointer rounded-full border-2 border-border px-3 py-1 text-sm text-muted-foreground hover:border-primary hover:text-primary">
      {calm ? "Animations: off (tap to turn on)" : "Animations: on (tap to calm down)"}
    </button>
  );
}
