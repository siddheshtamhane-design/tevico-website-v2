import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Torch } from "@/components/ui/Torch";
import { HERO_WAVES } from "./heroWaves";
import { HeroScreens } from "./HeroScreens";

// Comet = 3 fading trail segments + a bright head, all riding the same wave (lo-fi wireframe).
// Drawn in Tevico teal; opacities are a touch higher than the grey original so the lighter colour still reads.
const COMET = [
  { key: "48", dash: "48 400", offset: 50, width: 1.2, opacity: 0.2 },
  { key: "24", dash: "24 400", offset: 26, width: 1.4, opacity: 0.4 },
  { key: "10", dash: "10 400", offset: 12, width: 1.6, opacity: 0.75 },
  { key: "Dot", dash: "0.01 400", offset: 2, width: 4.5, opacity: 1 },
];

/** Flowing lines with comets travelling behind the hero (hidden on phones, as in the wireframe). */
function HeroWaves() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden [mask-image:linear-gradient(to_right,transparent_0%,#000_14%,#000_86%,transparent_100%)] md:block"
    >
      <svg width="100%" height="100%" viewBox="0 0 1440 572" preserveAspectRatio="xMidYMin slice" fill="none" className="block">
        <defs>
          {/* subtle teal glow: a soft blurred copy of each comet under the crisp one */}
          <filter id="tvCometGlow" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g stroke="var(--primary)" strokeLinecap="round" filter="url(#tvCometGlow)">
          {HERO_WAVES.map((w, i) =>
            COMET.map((c) => (
              <path
                key={`${i}-${c.key}`}
                className="tv-comet"
                pathLength={100}
                d={w.d}
                strokeWidth={c.width}
                strokeOpacity={+(w.head * c.opacity).toFixed(2)}
                strokeDasharray={c.dash}
                strokeDashoffset={c.offset}
                style={{
                  animation: `tvCl${w.variant}${c.key} 13s cubic-bezier(0.45, 0, 0.25, 1) ${w.delay}s infinite both`,
                }}
              />
            )),
          )}
        </g>
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section className="tv-hero relative overflow-hidden bg-background">
      {/* Tevico-teal glow rising from beneath the whole hero */}
      <div
        aria-hidden
        className="tv-glow pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(75%_100%_at_50%_100%,rgb(76_203_191/0.42),rgb(76_203_191/0.18)_40%,rgb(76_203_191/0.05)_70%,transparent_90%)]"
      />
      <HeroWaves />
      {/* cursor torch: fine grid and signals lit around the pointer */}
      <Torch cell={10} radius={220} signals={60} span={[1600, 900]} />

      <Container className="relative z-10 text-center">
        <h1 className="tv-hero-h1 mx-auto max-w-5xl text-balance font-normal leading-[1.15] tracking-tight">
          {/* non-breaking hyphen keeps "Enterprise‑grade" together on small screens */}
          Enterprise&#8209;grade CloudOps, Security, and Compliance{" "}
          <strong className="block font-bold text-secondary">for lean cloud teams.</strong>
        </h1>
        <p className="tv-hero-sub mx-auto max-w-xl text-foreground/80 lg:max-w-none lg:whitespace-nowrap">
          You focus on your business while we take care of your Cloud Cost, Security, Reliability &amp;
          Compliance
        </p>
        <Button href="#" className="tv-hero-cta px-6">
          Create free account <ArrowRight className="size-4" aria-hidden />
        </Button>

        <figure className="tv-hero-fig relative mx-auto max-w-5xl">
          <HeroScreens />
          <figcaption className="sr-only">
            The Tevico app: a workspace on auto-pilot with its security assessment and accounts, plus the welcome and library screens.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
