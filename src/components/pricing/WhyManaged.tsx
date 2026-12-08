import { Activity, Settings2, Users, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const POINTS: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: "Dedicated Managed Services support",
    body: "Peace of mind with a dedicated support team ready to help you round the clock.",
    Icon: Users,
  },
  {
    title: "Proactive monitoring and issue resolution",
    body: "Your cloud is monitored proactively, so issues are caught and resolved before they affect your business.",
    Icon: Activity,
  },
  {
    title: "Tailored solutions and optimisation",
    body: "Beyond troubleshooting: tailored solutions and continuous optimisation that keep your cloud efficient.",
    Icon: Settings2,
  },
];

export function WhyManaged() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          title={
            <>
              Why <strong>Managed Services?</strong>
            </>
          }
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {POINTS.map(({ title, body, Icon }) => (
            <li
              key={title}
              // a soft Tevico-teal wash rising from the bottom-left corner
              className="tv-card tv-pillar !bg-[radial-gradient(ellipse_120%_110%_at_0%_100%,rgb(76_203_191/0.22),rgb(76_203_191/0.07)_45%,transparent_75%)] p-6 sm:p-8"
            >
              <span className="tv-ico tv-ico-solid flex size-11 items-center justify-center bg-primary text-white">
                <Icon className="tv-ico-pop size-5" strokeWidth={1.7} aria-hidden />
              </span>
              <h3 className="mt-5 text-base font-semibold sm:text-lg">{title}</h3>
              <p className="mt-2 text-sm text-foreground/75">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
