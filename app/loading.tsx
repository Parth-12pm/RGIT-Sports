import { Basketball, CricketBall, Football, Shuttlecock, TennisBall } from "@/components/sports/icons";

export default function Loading() {
  return (
    <div role="status" className="jaali flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div aria-hidden className="flex items-end justify-center gap-5 sm:gap-8 pt-12">
        {[CricketBall, Football, Shuttlecock, Basketball, TennisBall].map((Icon, i) => (
          <div key={i} className="flex flex-col items-center"><div className="bounce-ball" style={{ animationDelay: `${i * 0.14}s` }}><Icon className="size-10 sm:size-12" /></div><div className="bounce-shadow mt-1 h-2 w-8 rounded-full bg-black/40" style={{ animationDelay: `${i * 0.14}s` }} /></div>
        ))}
      </div>
      <p className="font-display text-2xl text-primary">Warming up...</p>
    </div>
  );
}
