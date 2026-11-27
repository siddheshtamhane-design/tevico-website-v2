import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const STEPS = ["Sign up — free plan", "Connect your accounts — read-only", "We take it from there"];

/*
 * Starfield: a cluster of stars riding one collective wave that travels left → right behind the content, in three depths
 * (far = small, dim, slow; near = larger, brighter, faster). Each layer is one 1000×400 tile drawn
 * twice side by side and slid by half its width, so the drift loops without a seam.
 * Positions come from a seeded generator so server and client render the same stars.
 */
const TILE_W = 1000;
const TILE_H = 400;
const BAND_Y = 200; // centre line of the band

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

type Star = { x: number; y: number; r: number; o: number; tw: boolean };
// the wave the stars ride on: two full swells across one tile, so the loop stays seamless
const WAVE_AMP = 85;
const waveY = (x: number) => BAND_Y + WAVE_AMP * Math.sin((x / TILE_W) * Math.PI * 4);

function makeStars(count: number, seed: number, rMin: number, rMax: number, spread: number): Star[] {
  const rand = rng(seed);
  return Array.from({ length: count }, () => {
    // nearly every star rides the wave (sum of randoms ≈ bell curve around it); a few stray across the sky
    const x = rand() * TILE_W;
    const onWave = rand() < 0.92;
    const y = onWave ? waveY(x) + (rand() + rand() + rand() - 1.5) * spread : rand() * TILE_H;
    return {
      x,
      y: Math.min(TILE_H - 2, Math.max(2, y)),
      r: rMin + rand() * (rMax - rMin),
      o: 0.35 + rand() * 0.65,
      tw: rand() < 0.06, // only a few stars ever blink
    };
  });
}

// all layers travel together so the wave stays one collective ribbon; depth comes from size and
// brightness (far = small and dim, tightly packed; near = larger, brighter, looser)
const WAVE_DUR = 60;
const LAYERS = [
  { stars: makeStars(260, 11, 0.45, 0.9, 34), dur: WAVE_DUR, opacity: 0.6 }, // far
  { stars: makeStars(120, 23, 0.8, 1.4, 46), dur: WAVE_DUR, opacity: 0.85 }, // middle
  { stars: makeStars(40, 37, 1.2, 2.1, 60), dur: WAVE_DUR, opacity: 1 }, // near
];

function StarTile({ stars }: { stars: Star[] }) {
  return (
    <svg viewBox={`0 0 ${TILE_W} ${TILE_H}`} preserveAspectRatio="none" className="h-full w-1/2 shrink-0" aria-hidden>
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#FFFFFF"
          opacity={s.o}
          className={s.tw ? "tv-twinkle" : undefined}
          // each of those blinks teal once every 10–20 s, at its own moment
          style={s.tw ? { animationDuration: `${10 + ((i * 7) % 11)}s`, animationDelay: `${-((i * 13) % 200) / 10}s` } : undefined}
        />
      ))}
    </svg>
  );
}

function Starfield() {
  return (
    <div aria-hidden className="tv-sway pointer-events-none absolute inset-0 -z-10">
      {LAYERS.map((l, i) => (
        <div key={i} className="absolute inset-0 overflow-hidden" style={{ opacity: l.opacity }}>
          <div className="tv-drift flex h-full w-[200%]" style={{ animationDuration: `${l.dur}s` }}>
            <StarTile stars={l.stars} />
            <StarTile stars={l.stars} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Closing call to action — one dark, deep box (depth only, no lines, no haze) with a drifting star cluster. */
export function FinalCta() {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_75%_90%_at_50%_50%,#033A4C,#01202B_55%,#000E14)] px-5 py-14 text-center text-white shadow-[inset_0_0_140px_40px_rgb(0_0_0/0.6),0_40px_80px_-40px_rgb(1_32_43/0.7)] sm:px-10 sm:py-20">
          <Starfield />
          <h2 className="text-balance text-3xl font-medium tracking-tight text-white [text-shadow:0_2px_18px_rgb(0_0_0/0.85)] sm:text-4xl lg:text-5xl">
            Make your cloud <strong className="font-bold text-[#6FE3D7]">our job.</strong>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base font-medium text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.85)] sm:text-lg">
            Connect your accounts in minutes, free. From there, the outcome is ours to own.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {/* dark text on teal (≈ 9:1) instead of white on teal (≈ 2:1) */}
            <Button href="#" className="!text-[#00141C] shadow-[0_0_24px_rgb(76_203_191/0.45)] hover:!bg-[#6FE3D7]">
              Get started <ArrowRight className="size-4" aria-hidden />
            </Button>
            {/* solid white button: strongest contrast on the dark box */}
            <Link
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-tv bg-white px-5 py-3 text-sm font-semibold text-[#01202B] transition-colors hover:bg-primary-20"
            >
              Talk to us
            </Link>
          </div>
          <ol className="mx-auto mt-10 flex w-fit flex-col items-start gap-3 text-left text-sm font-semibold sm:w-auto sm:items-center text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.85)] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center bg-white/15 text-[11px] font-bold text-[#6FE3D7] [text-shadow:none]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
