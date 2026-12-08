import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConnectVisual, FixVisual, TakeOverVisual } from "@/components/mockups/StepVisuals";

// Each step has an illustration that shows its idea at a glance.
const STEPS: { title: string; body: string; card: ReactNode }[] = [
  {
    title: "You connect your cloud",
    body: "Read-only access, a few minutes. That is your part done.",
    card: <ConnectVisual />,
  },
  {
    title: "Tevico takes over",
    body: "Hundreds of checks across cost, security and reliability, on its own.",
    card: <TakeOverVisual />,
  },
  {
    title: "We manage it, around the clock",
    body: "Ongoing monitoring, reporting and upkeep, 24×7. You stay in control of the big calls.",
    card: <FixVisual />,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="pb-16 pt-10 sm:pb-24 sm:pt-12">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Connect once. The rest is <strong>on us</strong>.
            </>
          }
          subtitle="From day one, Tevico runs the same proven process on every account: assess, fix, report, repeat."
        />
        {/* subgrid: the number, title, text and screen rows line up across all three steps,
            and every screen stretches to the tallest one */}
        <ol className="mt-12 grid gap-12 md:grid-cols-3 md:grid-rows-[auto_auto_auto_1fr] md:gap-x-6 md:gap-y-0 lg:gap-x-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="text-center md:row-span-4 md:grid md:grid-rows-subgrid">
              <span className="inline-flex size-10 items-center justify-center justify-self-center rounded-tv bg-primary text-sm font-bold text-primary-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-base font-semibold sm:text-lg">{s.title}</h3>
              <p className="mx-auto mt-1 max-w-xs text-sm text-foreground/80">{s.body}</p>
              <div aria-hidden className="mt-6">{s.card}</div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
