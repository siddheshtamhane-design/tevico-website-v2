import { CircleCheck, Eye, Zap, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const MODES: { eyebrow: string; title: string; points: string[]; Icon: LucideIcon }[] = [
  {
    eyebrow: "Monitoring",
    title: "Read-only by default",
    points: ["Reads configuration, usage and billing data", "Never reads the data inside your systems", "No access to your code"],
    Icon: Eye,
  },
  {
    eyebrow: "Automation · Optional",
    title: "Only what you switch on",
    points: ["Runs only the workflows you enable", "You approve any extra permissions first", "Every action is logged"],
    Icon: Zap,
  },
];

export function AccessModel() {
  return (
    <section className="border-t border-border bg-surface py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Permissions"
          title={
            <>
              Clear about <strong>access.</strong>
            </>
          }
          subtitle="Monitoring and automation use different permissions. You stay in control of both."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {MODES.map(({ eyebrow, title, points, Icon }) => (
            <div key={title} className="tv-card tv-pillar p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">{eyebrow}</p>
                <Icon className="tv-ico tv-ico-pop size-5 text-subtle" aria-hidden />
              </div>
              <h3 className="mt-3 text-lg font-bold sm:text-xl">{title}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
