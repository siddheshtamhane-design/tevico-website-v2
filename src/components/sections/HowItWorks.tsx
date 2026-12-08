"use client";

import { useRef, type ReactNode } from "react";
import { useStepCycle } from "@/components/ui/useStepCycle";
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

const HOLD_MS = 2600; // how long a step stays highlighted
const TRAVEL_MS = 900; // the line running on to the next step

/*
 * The steps light up one by one: step 1 is highlighted, a line runs through it to step 2, which lights up,
 * then on to step 3; then it starts again. Runs only while on screen; with reduced motion all steps show.
 */
export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { active, reach } = useStepCycle(STEPS.length, ref, HOLD_MS, TRAVEL_MS);

  return (
    <section id="our-process" className="pb-16 pt-10 sm:pb-24 sm:pt-12">
      <Container>
        <SectionHeading
          eyebrow="Our process"
          title={
            <>
              Connect once. The rest is <strong>on us</strong>.
            </>
          }
          subtitle="From day one, Tevico runs the same proven process on every account: assess, fix, report, repeat."
        />
        {/* subgrid: the number, title, text and screen rows line up across all three steps,
            and every screen stretches to the tallest one */}
        <ol
          ref={ref}
          className="relative mt-12 grid gap-12 md:grid-cols-3 md:grid-rows-[auto_auto_auto_1fr] md:gap-x-6 md:gap-y-0 lg:gap-x-8"
        >
          {/* the line through the step numbers: a faint track, and the teal run that travels along it */}
          <span aria-hidden className="pointer-events-none absolute inset-x-[16.6%] top-5 hidden h-0.5 -translate-y-1/2 bg-primary-20 md:block">
            <span
              className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#4CCBBF,#0088F8_85%,#4CCBBF)] transition-[width] ease-in-out"
              style={{ width: `${(reach / (STEPS.length - 1)) * 100}%`, transitionDuration: reach === 0 ? "300ms" : `${TRAVEL_MS}ms` }}
            >
              <span className="absolute -right-1 top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#0088F8] shadow-[0_0_10px_3px_rgb(0_136_248/0.45)]" />
            </span>
          </span>
          {STEPS.map((s, i) => {
            const on = active === -1 || active === i;
            return (
              <li
                key={s.title}
                aria-current={active === i ? "step" : undefined}
                className="relative text-center md:row-span-4 md:grid md:grid-rows-subgrid"
              >
                <span
                  className={`relative z-10 inline-flex size-10 items-center justify-center justify-self-center rounded-tv text-sm font-bold transition-all duration-500 ${
                    on
                      ? "scale-110 bg-primary text-primary-foreground shadow-[0_0_0_6px_rgb(76_203_191/0.18),0_0_22px_4px_rgb(0_136_248/0.22)]"
                      : "bg-[#EEF9F7] text-secondary ring-1 ring-inset ring-primary-50"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={`mt-5 text-base font-semibold transition-[color,opacity] duration-500 sm:text-lg ${on ? "text-secondary" : "md:opacity-60"}`}>{s.title}</h3>
                <p className={`mx-auto mt-1 max-w-xs text-sm text-foreground/80 transition-opacity duration-500 ${on ? "" : "md:opacity-60"}`}>{s.body}</p>
                <div
                  aria-hidden
                  className={`mt-6 transition-[box-shadow,transform,opacity] duration-500 ${on ? "-translate-y-1 shadow-[0_18px_40px_-18px_rgb(15_128_118/0.45)] ring-1 ring-primary/60" : "md:opacity-60"}`}
                >
                  {s.card}
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
