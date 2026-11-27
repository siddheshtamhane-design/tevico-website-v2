import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LibraryMockup, WelcomeMockup, WorkspaceMockup } from "@/components/mockups/AppMockups";

// Each step shows the matching screen of the Tevico app.
const STEPS: { title: string; body: string; card: ReactNode }[] = [
  {
    title: "You connect your cloud",
    body: "Read-only access, a few minutes. That is your part done.",
    card: <WelcomeMockup />,
  },
  {
    title: "Tevico takes over",
    body: "Hundreds of checks across cost, security and reliability, on its own.",
    card: <WorkspaceMockup />,
  },
  {
    title: "We fix, report and keep it that way",
    body: "Fixes, audit-ready reports and re-checks, 24×7. You approve the big calls.",
    card: <LibraryMockup />,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-surface py-16 sm:py-24">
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
              <p className="mx-auto mt-1 max-w-xs text-sm text-muted">{s.body}</p>
              {/* hover a screen to see it at work (micro animations in globals.css, .tv-mock-live) */}
              <div
                aria-hidden
                className="tv-mock-live mt-6 min-h-[344px] md:min-h-0 [&>div]:flex [&>div]:h-full [&>div]:flex-col [&>div>div:last-child]:flex-1"
              >
                {s.card}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
