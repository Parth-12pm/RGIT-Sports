import { Basketball, CricketBall, Football, Shuttlecock, TennisBall } from "@/components/sports/icons";

export default function Loading() {
  return (
    <div role="status" className="jaali flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div aria-hidden className="flex items-end gap-4 pt-14 sm:gap-6">
        {[CricketBall, Football, Shuttlecock, Basketball, TennisBall].map((Icon, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="bounce-ball" style={{ animationDelay: `${i * 0.12}s` }}><Icon className="size-10 sm:size-12" /></div>
            <div className="mt-1 h-2 w-8 rounded-full bg-foreground/20" />
          </div>
        ))}
      </div>
      <p className="font-display text-2xl text-primary">Warming up...</p>
      <div aria-hidden className="h-2.5 w-48 overflow-hidden rounded-full border-2 border-foreground/40"><div className="splash-bar h-full origin-left rounded-full bg-gradient-to-r from-[#ff5c95] via-[#ffbe2e] to-[#4fd1c5]" style={{ animationDuration: "1.6s", animationIterationCount: "infinite" }} /></div>
    </div>
  );
}
