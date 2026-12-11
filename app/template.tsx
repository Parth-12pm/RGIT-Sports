import type { ReactNode } from "react";

/* A template remounts on every navigation, so these CSS animations replay on each page change. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden className="curtain" />
      <div className="page-in">{children}</div>
    </>
  );
}
