"use client";
import { Chess, type Square } from "chess.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkmate } from "./checkmate";
import { chooseMove, type Level } from "@/lib/chess-ai";

const glyph: Record<string, string> = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const files = "abcdefgh";

/** chess.js keeps undo history only on the same object, so copy by replaying the moves. */
function cloneGame(g: Chess) { const c = new Chess(); g.history().forEach((m) => c.move(m)); return c; }

function Play() {
  const [game, setGame] = useState(() => new Chess());
  const [from, setFrom] = useState<Square | null>(null);
  const [last, setLast] = useState<{ from: string; to: string } | null>(null);
  const [level, setLevel] = useState<Level>("easy");
  const [busy, setBusy] = useState(false);
  const thinking = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (thinking.current) clearTimeout(thinking.current); }, []);

  const targets = useMemo(() => (from ? game.moves({ square: from, verbose: true }).map((m) => m.to as string) : []), [from, game]);
  const over = game.isGameOver();
  const status = game.isCheckmate() ? (game.turn() === "b" ? "Checkmate! You win." : "Checkmate. The computer wins.")
    : game.isDraw() ? "Draw." : game.turn() === "w" ? (game.inCheck() ? "Check! Your move (white)." : "Your move (white).") : `Computer is thinking${level === "extreme" ? " hard" : ""}...`;

  const click = (sq: Square) => {
    if (over || busy || game.turn() !== "w") return;
    const piece = game.get(sq);
    if (from && targets.includes(sq)) {
      const g = cloneGame(game);
      const m = g.move({ from, to: sq, promotion: "q" });
      setFrom(null); setLast({ from: m.from, to: m.to }); setGame(g);
      if (!g.isGameOver()) {
        setBusy(true);
        thinking.current = setTimeout(() => {
          const r = chooseMove(g, level);
          setBusy(false);
          if (!r) return;
          const g2 = cloneGame(g); g2.move(r.san);
          setLast({ from: r.from, to: r.to }); setGame(g2);
        }, 350);
      }
      return;
    }
    setFrom(piece && piece.color === "w" ? sq : null);
  };
  const reset = () => { if (thinking.current) clearTimeout(thinking.current); setBusy(false); setGame(new Chess()); setFrom(null); setLast(null); };
  const undo = () => {
    if (busy) return;
    const h = game.history(); if (!h.length) return;
    const g2 = new Chess(); h.slice(0, game.turn() === "w" ? -2 : -1).forEach((m) => g2.move(m));
    setGame(g2); setFrom(null); setLast(null);
  };
  const board = game.board();
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div role="group" aria-label="Chess board. You play white." className="painted grid aspect-square w-full max-w-80 grid-cols-8 grid-rows-8 overflow-hidden rounded-lg border-4 border-primary">
        {board.flatMap((row, r) => row.map((p, c) => {
          const sq = `${files[c]}${8 - r}` as Square;
          const dark = (r + c) % 2 === 1;
          const picked = from === sq, hint = targets.includes(sq), recent = last && (last.from === sq || last.to === sq);
          const king = p?.type === "k" && game.inCheck() && game.turn() === p.color;
          return (
            <button key={sq} type="button" onClick={() => click(sq)} aria-label={`${sq}${p ? ` ${p.color === "w" ? "white" : "black"} ${p.type}` : ""}`}
              className={`relative flex items-center justify-center text-[clamp(1.2rem,6vw,1.9rem)] leading-none ${king ? "bg-primary" : picked ? "bg-accent" : recent ? (dark ? "bg-[#d49a3f]" : "bg-[#fff0a8]") : dark ? "bg-[#b9772f]" : "bg-[#ffe7bb]"}`}>
              {p && <span style={{ color: p.color === "w" ? "#fff" : "#2a1033", textShadow: p.color === "w" ? "0 0 2px #2a1033, 0 0 2px #2a1033" : "none" }}>{glyph[p.type]}{"︎"}</span>}
              {hint && <span className={`absolute rounded-full ${p ? "inset-1 border-4 border-primary/70" : "size-3 bg-primary/60"}`} />}
            </button>
          );
        }))}
      </div>
      <p role="status" className="min-h-6 text-center font-semibold text-muted-foreground">{status}</p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <label className="flex items-center gap-2 text-sm font-semibold">Level
          <select value={level} disabled={busy} onChange={(e) => setLevel(e.target.value as Level)} className="rounded-full border-2 border-input bg-card px-3 py-1 font-semibold">
            <option value="easy">Easy</option><option value="hard">Hard</option><option value="extreme">Extreme</option>
          </select>
        </label>
        <Button variant="outline" size="sm" onClick={undo} disabled={busy || game.history().length === 0}>Undo</Button>
        <Button variant="outline" size="sm" onClick={reset}>New game</Button>
      </div>
    </div>
  );
}

export function ChessGame() {
  const [mode, setMode] = useState<"play" | "watch">("play");
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div role="tablist" aria-label="Chess mode" className="inline-flex max-w-full rounded-full border-2 p-1">
        {([["play", "Play the computer"], ["watch", "Watch a checkmate"]] as const).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={mode === k} type="button" onClick={() => setMode(k)}
            className={`rounded-full px-3 py-1.5 text-center text-sm font-bold leading-tight sm:px-4 ${mode === k ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{label}</button>
        ))}
      </div>
      {mode === "play" ? <Play /> : <Checkmate />}
    </div>
  );
}
