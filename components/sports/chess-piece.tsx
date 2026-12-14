/* Chess pieces drawn as SVG. Unicode chess glyphs turn into colour emoji on iOS, which ignores text colour, so white and
   black looked identical there. These render the same on every device. */
const INK = "#2a1033", CREAM = "#fff6e6";
const PATHS: Record<string, { body: string; detail?: string }> = {
  p: { body: "M22.5 9.5a4.6 4.6 0 0 0-2.7 8.3c-3.2 1.6-4.8 5-4.8 8.7h15c0-3.7-1.6-7.1-4.8-8.700a4.6 4.6 0 0 0-2.7-8.300zM12.5 36.500c0-3.6 2.4-6.8 5-8h10c2.6 1.2 5 4.4 5 8z", detail: "M17.5 28.500h10" },
  r: { body: "M11 36.500h23v-4H11zM13 32.500h19l-1.5-14h-16zM11 14.500h4.200v3.200H19v-3.200h7v3.200h3.800v-3.200H34v6.500H11zM14.5 14.500V9.500h4v3h3v-3h4v3h3v-3h4v5z", detail: "M14 21h17M15.5 27.500h14" },
  n: { body: "M13 36.500c0-6 1.5-9.5 5.5-12.5-3.5.2-5.5 2.4-7 4.5-.5-5 2.5-11 7.5-14.500l1.5-5 3 3.500c6 1.2 9.5 6.5 9.5 14 0 4-.5 7-1 10.500z", detail: "M17.5 15.500l2 1.2" },
  b: { body: "M22.5 6.500c-4.5 3.5-8 8-6.5 13 .8 2.2 2.7 3.7 3 5.500h-6v4h4c-.6 2-2.3 3-4.5 3.800v3.700h20v-3.700c-2.2-.8-3.9-1.8-4.5-3.800h4v-4h-6c.3-1.8 2.2-3.3 3-5.5 1.5-5-2-9.5-6.5-13z", detail: "M22.5 12.500v7M19.5 16h6" },
  q: { body: "M9.5 13.500l5 17 2.5-14 5.5 14 5.5-14 2.5 14 5-17-3 22.500h-24zM11.5 35.500h22v3.500h-22z", detail: "M13.5 31.500h18" },
  k: { body: "M20.5 5.500h4v3h3v4h-3v3.500h-4V12.500h-3v-4h3zM22.5 17.500c-6 2.8-11.5 5.8-11.5 12.500v6.500h23V30c0-6.7-5.5-9.7-11.5-12.500z", detail: "M12.5 31.500h20" },
};
export function ChessPiece({ type, white, className }: { type: string; white: boolean; className?: string }) {
  const d = PATHS[type.toLowerCase()];
  if (!d) return null;
  const fill = white ? CREAM : INK, line = white ? INK : CREAM;
  return (
    <svg viewBox="0 0 45 45" aria-hidden className={className} style={{ filter: white ? "drop-shadow(0 1px 0 rgba(42,16,51,.35))" : "drop-shadow(0 1px 0 rgba(255,246,230,.35))" }}>
      <path d={d.body} fill={fill} stroke={white ? INK : "#7a4a8a"} strokeWidth="1.8" strokeLinejoin="round" />
      {d.detail && <path d={d.detail} fill="none" stroke={line} strokeWidth="1.3" strokeLinecap="round" opacity={white ? 0.7 : 0.8} />}
    </svg>
  );
}
