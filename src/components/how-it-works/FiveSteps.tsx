import type { ReactNode } from "react";
import { RefreshCw } from "lucide-react";
import { SignInMockup, WelcomeMockup, WorkspaceMockup } from "@/components/mockups/AppMockups";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Small product sketch beside each step, drawn in Tevico tokens. */
function Panel({ children }: { children: ReactNode }) {
  return <div className="tv-card p-4 text-xs">{children}</div>;
}


const BARS = [38, 55, 32, 62, 45, 78, 52, 70, 40, 58];

const STEPS: { title: string; body: string; visual: ReactNode }[] = [
  {
    title: "Subscribe and sign up",
    body: "Create your Tevico account in a few minutes, or subscribe through a cloud marketplace.",
    visual: <SignInMockup />,
  },
  {
    title: "Connect and onboard",
    body: "Tevico reviews your setup, picks the metrics to track and configures itself. Read-only access to start.",
    visual: <WelcomeMockup />,
  },
  {
    title: "Monitoring starts",
    body: "Your accounts are watched around the clock from day one.",
    visual: (
      <Panel>
        <p className="flex items-center gap-2 font-semibold">
          <span className="tv-live size-2 rounded-full bg-primary" />
          Monitoring · 24×7
        </p>
        <div className="mt-3 flex h-10 items-end gap-1">
          {BARS.map((h, i) => (
            <span key={i} className={`flex-1 ${i === 5 ? "bg-primary" : "bg-primary-50"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </Panel>
    ),
  },
  {
    title: "One dashboard for every asset",
    body: "See resources, usage and waste across accounts and regions in one place.",
    visual: <WorkspaceMockup />,
  },
  {
    title: "Plan · Do · Check · Act",
    body: "Add or change metrics, fixes and workflows as your needs change.",
    visual: (
      <Panel>
        {/* read clockwise: Plan → Do → Check → Act */}
        <div className="grid grid-cols-2 gap-2 text-center font-semibold">
          {["Plan", "Do", "Act", "Check"].map((t) => (
            <span key={t} className="bg-primary-20 py-2 text-secondary">
              {t}
            </span>
          ))}
        </div>
        <RefreshCw className="mx-auto mt-2 size-3.5 text-primary" aria-hidden />
      </Panel>
    ),
  },
];

export function FiveSteps() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Five steps"
          title={
            <>
              Five steps to <strong>autopilot.</strong>
            </>
          }
          subtitle="From sign-up to a dashboard that keeps working for you."
        />

        <ol className="tv-card mt-12 divide-y divide-border">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative grid gap-6 p-5 sm:p-8 md:grid-cols-[1fr_minmax(0,340px)] md:gap-10">
              {/* the thread joining the step numbers (runs behind each number box) */}
              <span
                aria-hidden
                className={`absolute left-[calc(2rem+1.25rem-0.5px)] hidden w-px bg-primary-50 md:block ${
                  i === 0 ? "top-8 bottom-0" : i === STEPS.length - 1 ? "top-0 h-8" : "inset-y-0"
                }`}
              />
              <div className="relative flex gap-5">
                <span className="z-10 flex size-10 shrink-0 items-center justify-center self-start rounded-tv bg-primary text-sm font-bold text-primary-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-semibold sm:text-lg">{s.title}</h3>
                  <p className="mt-1 max-w-md text-sm text-muted">{s.body}</p>
                </div>
              </div>
              {/* the step visual is a card: lifts with the teal shockwave on hover */}
              <div aria-hidden className="tv-pillar">
                {s.visual}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
