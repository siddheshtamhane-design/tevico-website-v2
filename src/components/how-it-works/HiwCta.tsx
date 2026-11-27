import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Closing call to action — same teal panel as the homepage's final CTA. */
export function HiwCta() {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="rounded-tv bg-primary-20 px-5 py-12 text-center ring-1 ring-primary-50 sm:px-10 sm:py-16">
          <h2 className="text-balance text-3xl tracking-tight sm:text-4xl lg:text-5xl">
            Try Tevico with <strong className="font-bold text-secondary">no hidden cost.</strong>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-foreground/80 sm:text-lg">
            Create a free account and connect your first cloud account in minutes.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#">
              Create free account <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href="mailto:connect@tevi.co" variant="outline">
              Talk to us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
