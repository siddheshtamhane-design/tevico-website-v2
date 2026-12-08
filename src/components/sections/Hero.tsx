import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroScreens } from "./HeroScreens";
import { LogoMarquee } from "./LogoMarquee";

/*
 * Hero + customers, one white stage: text on the left, the app screen on the right, a subtle
 * ribbon of teal light fibres flowing behind, and the customer logos along the bottom.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground">
      {/* halftone texture (~70% Tevico teal, ~30% Comprinno blue): from the top-left corner, with a subtle wave */}
      <div aria-hidden className="tv-halftone pointer-events-none absolute inset-0 -z-10">
        <div className="tv-halftone-wash absolute inset-0" />
        <div className="tv-halftone-dots absolute inset-0" />
        <div className="tv-halftone-wave absolute inset-0" />
      </div>
      <div className="tv-hero relative">
        <Container className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
          <div className="text-left">
            <h1 className="tv-hero-h1 max-w-xl text-balance font-normal leading-[1.12] tracking-tight">
              {/* non-breaking hyphen keeps "Enterprise‑grade" together on small screens */}
              Enterprise&#8209;grade{" "}
              <strong className="font-bold text-[#0F8076]">CloudOps, Security,</strong> and{" "}
              <strong className="font-bold text-[#0F8076]">Compliance</strong>{" "}
              <span className="block">for lean cloud teams.</span>
            </h1>
            <p className="tv-hero-sub max-w-lg text-foreground/80">
              You focus on your business while we take care of your Cloud Cost, Security, Reliability &amp;
              Compliance
            </p>
            <div className="tv-hero-cta flex flex-wrap gap-3">
              <Button href="#" className="px-6">
                Create free account <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </div>

          {/* the illustrations get extra room: the column runs a little past the container on large screens */}
          <figure className="relative lg:-mr-16 xl:-mr-28">
            <HeroScreens />
            <figcaption className="sr-only">
              The Tevico app: a workspace on auto-pilot with its security assessment and accounts, plus the welcome and library screens.
            </figcaption>
          </figure>
        </Container>
      </div>

      {/* customers, on the same stage */}
      <LogoMarquee embedded />
    </section>
  );
}
