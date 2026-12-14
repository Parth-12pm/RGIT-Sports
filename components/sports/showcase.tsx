import { InView, Tilt } from "@/components/motion/primitives";
import { PatternOverlay } from "./ornaments";
import { Art, TILE_BGS, type ArtName } from "./art";

const SPORTS: { label: string; art: ArtName; note: string }[] = [
  { label: "Cricket", art: "batter", note: "Box cricket to Olympia" },
  { label: "Football", art: "football-dribble", note: "TPL and FPL" },
  { label: "Badminton", art: "badminton-smash", note: "SmashIT and trials" },
  { label: "Basketball", art: "basketball-dribble", note: "Inter-class matches" },
  { label: "Table Tennis", art: "tt-lunge", note: "Indoor tournaments" },
  { label: "Yoga", art: "yoga-warrior", note: "Yearly yoga camp" },
];

/** A row of cut-out athletes on pastel pattern tiles. */
export function SportsShowcase() {
  return (
    <div className="mx-auto grid max-w-md grid-cols-1 gap-x-8 gap-y-14 min-[460px]:max-w-none min-[460px]:grid-cols-2 sm:gap-x-9 sm:gap-y-16 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
      {SPORTS.map((s, i) => {
        const [a, b] = TILE_BGS[i % TILE_BGS.length]!;
        return (
          <InView key={s.label} delay={i * 0.06}>
            <Tilt>
              <div className="corners rounded-3xl"><figure className="painted group relative aspect-[4/5] overflow-hidden rounded-3xl border-2" style={{ background: `linear-gradient(170deg, ${a}, ${b})` }}>
                <PatternOverlay variant={i % 4} />
                <Art name={s.art} flat className="absolute inset-x-0 bottom-[24%] mx-auto h-[62%] w-[84%] object-contain object-bottom transition-transform duration-500 group-hover:scale-105" />
                <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl border-2 border-foreground bg-card px-2 py-1.5 text-center sm:px-3 sm:py-2">
                  <p className="font-display text-lg leading-tight text-primary sm:text-2xl">{s.label}</p>
                  <p className="hidden text-sm text-muted-foreground sm:block">{s.note}</p>
                </figcaption>
              </figure></div>
            </Tilt>
          </InView>
        );
      })}
    </div>
  );
}

