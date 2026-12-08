"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { InventoryPage, MonitoringPage, OnboardPage, SignUpPage, WorkflowPage } from "@/components/mockups/HiwMockups";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useStepCycle } from "@/components/ui/useStepCycle";

const STEPS: { title: string; body: string; visual: ReactNode }[] = [
  {
    title: "Subscribe and sign up",
    body: "Create your Tevico account in a few minutes, or subscribe through a cloud marketplace.",
    visual: <SignUpPage />,
  },
  {
    title: "Connect and onboard",
    body: "Tevico reviews your setup, picks the metrics to track and configures itself. Read-only access to start.",
    visual: <OnboardPage />,
  },
  {
    title: "Monitoring starts",
    body: "Your accounts are watched around the clock from day one.",
    visual: <MonitoringPage />,
  },
  {
    title: "One dashboard for every asset",
    body: "See resources, usage and waste across accounts and regions in one place.",
    visual: <InventoryPage />,
  },
  {
    title: "Plan · Do · Check · Act",
    body: "Add or change metrics, fixes and workflows as your needs change.",
    visual: <WorkflowPage />,
  },
];

const BOX = 40; // the step number box (px)

/*
 * Five steps, lit up one by one (as on the homepage, but vertical): a step is highlighted, a line runs down from
 * its number box to the next one, which lights up, and so on. The line runs only in the gaps between the boxes.
 */
export function FiveSteps() {
  const listRef = useRef<HTMLOListElement>(null);
  const boxRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [tops, setTops] = useState<number[]>([]); // each number box's top, relative to the list
  const { active, reach } = useStepCycle(STEPS.length, listRef, 3200, 900);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      // offsets ignore the active box's scale, so the line meets each box's real edge
      setTops(boxRefs.current.map((b) => (b ? (b.offsetParent as HTMLElement).offsetTop + b.offsetTop : 0)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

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

        <ol ref={listRef} className="relative mt-12 space-y-14 sm:space-y-20">
          {/* the connectors: one segment per gap, from the bottom edge of a box to the top edge of the next */}
          {tops.length === STEPS.length &&
            tops.slice(0, -1).map((top, i) => {
              const h = tops[i + 1] - top - BOX;
              return (
                <span key={i} aria-hidden className="pointer-events-none absolute left-5 w-0.5 -translate-x-1/2 bg-primary-20" style={{ top: top + BOX, height: h }}>
                  <span
                    className="absolute inset-x-0 top-0 bg-[linear-gradient(180deg,#4CCBBF,#0088F8)] transition-[height] ease-in-out"
                    style={{ height: reach > i ? "100%" : "0%", transitionDuration: reach === 0 ? "300ms" : "900ms" }}
                  />
                </span>
              );
            })}

          {STEPS.map((s, i) => {
            const on = active === -1 || active === i;
            return (
              <li key={s.title} aria-current={active === i ? "step" : undefined} className="relative grid gap-6 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] md:gap-10">
                <div className="flex gap-5">
                  <span
                    ref={(el) => {
                      boxRefs.current[i] = el;
                    }}
                    className={`relative z-10 flex size-10 shrink-0 items-center justify-center self-start rounded-tv text-sm font-bold transition-all duration-500 ${
                      on
                        ? "scale-110 bg-primary text-primary-foreground shadow-[0_0_0_6px_rgb(76_203_191/0.18),0_0_22px_4px_rgb(0_136_248/0.22)]"
                        : "bg-[#EEF9F7] text-secondary ring-1 ring-inset ring-primary-50"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`transition-opacity duration-500 ${on ? "" : "md:opacity-60"}`}>
                    <h3 className={`text-lg font-semibold transition-colors duration-500 sm:text-xl ${on ? "text-secondary" : ""}`}>{s.title}</h3>
                    <p className="mt-2 max-w-sm text-sm text-foreground/80 sm:text-base">{s.body}</p>
                  </div>
                </div>
                <div
                  aria-hidden
                  className={`ml-[60px] transition-[transform,opacity,filter] duration-500 md:ml-0 ${on ? "-translate-y-1" : "md:opacity-60 md:saturate-50"}`}
                >
                  {s.visual}
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
