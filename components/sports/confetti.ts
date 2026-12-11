"use client";
import confetti from "canvas-confetti";

export function sportsConfetti(origin = { x: 0.5, y: 0.7 }) {
  const base = { origin, disableForReducedMotion: true, spread: 80, startVelocity: 42 };
  const shapes = ["🏏", "⚽", "🏸", "🏀", "🏆"].map((text) => confetti.shapeFromText({ text, scalar: 2 }));
  void confetti({ ...base, particleCount: 26, shapes, scalar: 2, flat: true });
  void confetti({ ...base, particleCount: 70, colors: ["#a8104f", "#ffb000", "#0b6b68", "#ff5c95"] });
}
