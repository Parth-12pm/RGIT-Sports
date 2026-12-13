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
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
      {SPORTS.map((s, i) => {
        const [a, b] = TILE_BGS[i % TILE_BGS.length]!;
        return (
          <InView key={s.label} delay={i * 0.06}>
            <Tilt>
              <div className="corners rounded-3xl"><figure className="painted group relative aspect-[4/5] overflow-hidden rounded-3xl border-2" style={{ background: `linear-gradient(170deg, ${a}, ${b})` }}>
                <PatternOverlay variant={i % 4} />
                <Art name={s.art} flat className="absolute inset-x-0 bottom-[20%] mx-auto h-[68%] sm:bottom-[23%] sm:h-[66%] w-[92%] object-contain object-bottom transition-transform duration-500 group-hover:scale-105" />
                <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl border-2 border-foreground bg-card px-3 py-2 text-center">
                  <p className="font-display text-xl text-primary sm:text-2xl">{s.label}</p>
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

