import { Chess, type Move } from "chess.js";

export type Level = "easy" | "hard" | "extreme";
const VAL: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
/* Small piece-square tables (white's view, rank 8 first). Pieces not listed use zero. */
const PST: Record<string, number[]> = {
  p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
};

/** Static score from white's point of view, in centipawns. */
function evaluate(g: Chess): number {
  let score = 0;
  const board = g.board();
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const p = board[r]![c]; if (!p) continue;
    const idx = p.color === "w" ? r * 8 + c : (7 - r) * 8 + c;
    const v = VAL[p.type]! + (PST[p.type]?.[idx] ?? 0);
    score += p.color === "w" ? v : -v;
  }
  return score;
}

const order = (moves: Move[]) => moves.sort((a, b) => (b.captured ? VAL[b.captured]! * 10 - VAL[b.piece]! : 0) + (b.promotion ? 800 : 0) + (b.san.includes("+") ? 50 : 0) - ((a.captured ? VAL[a.captured]! * 10 - VAL[a.piece]! : 0) + (a.promotion ? 800 : 0) + (a.san.includes("+") ? 50 : 0)));

class Timeout extends Error {}
function search(g: Chess, depth: number, alpha: number, beta: number, deadline: number, ply: number): number {
  if (Date.now() > deadline) throw new Timeout();
  if (g.isCheckmate()) return g.turn() === "w" ? -100000 + ply : 100000 - ply;
  if (g.isDraw()) return 0;
  if (depth === 0) return evaluate(g);
  const white = g.turn() === "w";
  let best = white ? -Infinity : Infinity;
  for (const m of order(g.moves({ verbose: true }))) {
    g.move(m);
    const v = search(g, depth - 1, alpha, beta, deadline, ply + 1);
    g.undo();
    if (white) { best = Math.max(best, v); alpha = Math.max(alpha, v); } else { best = Math.min(best, v); beta = Math.min(beta, v); }
    if (beta <= alpha) break;
  }
  return best;
}

function bestMove(game: Chess, maxDepth: number, ms: number): Move | null {
  const g = new Chess(game.fen());
  const moves = order(g.moves({ verbose: true }));
  if (!moves.length) return null;
  const white = g.turn() === "w";
  const deadline = Date.now() + ms;
  let best = moves[0]!;
  for (let depth = 1; depth <= maxDepth; depth++) {
    let bestV = white ? -Infinity : Infinity, bestHere = best;
    try {
      for (const m of moves) {
        g.move(m);
        const v = search(g, depth - 1, -Infinity, Infinity, deadline, 1) + Math.random() * 2;
        g.undo();
        if (white ? v > bestV : v < bestV) { bestV = v; bestHere = m; }
      }
    } catch (e) { if (e instanceof Timeout) break; throw e; }
    best = bestHere;
    moves.sort((a, b) => (a === best ? -1 : b === best ? 1 : 0)); // search the previous best first next time
    if (Math.abs(bestV) > 90000) break; // mate found
  }
  return best;
}

/** Easy plays a capture or check when it sees one, otherwise random. Hard looks 2 moves ahead. Extreme searches up to 4 moves for about 2 seconds. */
export function chooseMove(game: Chess, level: Level): Move | null {
  const moves = game.moves({ verbose: true });
  if (!moves.length) return null;
  if (level === "easy") {
    const score = (m: Move) => (m.captured ? VAL[m.captured]! / 10 - VAL[m.piece]! / 100 : 0) + (m.san.includes("#") ? 1000 : m.san.includes("+") ? 5 : 0) + Math.random() * 6;
    return moves.sort((a, b) => score(b) - score(a))[0]!;
  }
  return level === "hard" ? bestMove(game, 2, 800) : bestMove(game, 4, 2200);
}
