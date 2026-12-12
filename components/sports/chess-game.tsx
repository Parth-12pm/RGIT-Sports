"use client";
import { Chess, type Move, type Square } from "chess.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkmate } from "./checkmate";

const glyph: Record<string, string> = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const value: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const files = "abcdefgh";

/** Picks a capture or check when there is one, otherwise a random legal move. Easy on purpose. */
function reply(game: Chess): Move | null {
  const moves = game.moves({ verbose: true });
  if (!moves.length) return null;
  const score = (m: Move) => (m.captured ? value[m.captured]! * 10 - value[m.piece]! : 0) + (m.san.includes("#") ? 1000 : m.san.includes("+") ? 5 : 0) + Math.random() * 4;
  return moves.sort((a, b) => score(b) - score(a))[0]!;
}

function Play() {
  const [game, setGame] = useState(() => new Chess());
  const [from, setFrom] = useState<Square | null>(null);
  const [last, setLast] = useState<{ from: string; to: string } | null>(null);
  const thinking = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (thinking.current) clearTimeout(thinking.current); }, []);

  const targets = useMemo(() => (from ? game.moves({ square: from, verbose: true }).map((m) => m.to as string) : []), [from, game]);
  const over = game.isGameOver();
  const status = game.isCheckmate() ? (game.turn() === "b" ? "Checkmate! You win." : "Checkmate. The computer wins.")
    : game.isDraw() ? "Draw." : game.turn() === "w" ? (game.inCheck() ? "Check! Your move (white)." : "Your move (white).") : "Computer is thinking...";

  const click = (sq: Square) => {
    if (over || game.turn() !== "w") return;
    const piece = game.get(sq);
    if (from && targets.includes(sq)) {
      const g = new Chess(game.fen());
      const m = g.move({ from, to: sq, promotion: "q" });
      setFrom(null); setLast({ from: m.from, to: m.to }); setGame(g);
      if (!g.isGameOver()) thinking.current = setTimeout(() => {
        const r = reply(g); if (!r) return;
        const g2 = new Chess(g.fen()); g2.move(r.san);
        setLast({ from: r.from, to: r.to }); setGame(g2);
      }, 600);
      return;
    }
    setFrom(piece && piece.color === "w" ? sq : null);
  };
  const reset = () => { if (thinking.current) clearTimeout(thinking.current); setGame(new Chess()); setFrom(null); setLast(null); };
  const board = game.board();
  return (
    <div className="flex flex-col items-center gap-3">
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
      <Button variant="outline" size="sm" onClick={reset}>New game</Button>
    </div>
  );
}

export function ChessGame() {
  const [mode, setMode] = useState<"play" | "watch">("play");
  return (
    <div className="flex flex-col items-center gap-4">
      <div role="tablist" aria-label="Chess mode" className="inline-flex rounded-full border-2 p-1">
        {([["play", "Play the computer"], ["watch", "Watch a checkmate"]] as const).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={mode === k} type="button" onClick={() => setMode(k)}
            className={`rounded-full px-4 py-1.5 text-sm font-bold ${mode === k ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{label}</button>
        ))}
      </div>
      {mode === "play" ? <Play /> : <Checkmate />}
    </div>
  );
}
