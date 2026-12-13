import type { ReactNode } from "react";
import { Basketball, CricketBall, Football } from "@/components/sports/icons";

/* A template remounts on every navigation, so these CSS animations replay on each page change. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden className="curtain">
        <div className="curtain-badge">
          <div className="flex items-end gap-4">
            {[CricketBall, Football, Basketball].map((Icon, i) => (
              <div key={i} className="bounce-ball" style={{ animationDelay: `${i * 0.12}s`, animationDuration: ".6s" }}><Icon className="size-10" /></div>
            ))}
          </div>
          <p className="mt-3 font-display text-lg text-[#fff6e6]">Loading...</p>
        </div>
      </div>
      <div className="page-in">{children}</div>
    </>
  );
}
