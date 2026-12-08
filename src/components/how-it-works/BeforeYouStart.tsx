import { ChartColumn, Clock, Lock, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";

// TODO: confirm the connect time with the product team, then replace "[N]".
const NEEDS: { title: string; body: string; Icon: LucideIcon }[] = [
  { title: "Access", body: "An admin who can create a read-only role in your cloud account.", Icon: Lock },
  { title: "Time", body: "About [N] minutes to connect your first account.", Icon: Clock },
  { title: "Cost", body: "Provider-side logging usually costs little and depends on your settings.", Icon: ChartColumn },
];

export function BeforeYouStart() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Before you start"
          title={
            <>
              Before you <strong>start.</strong>
            </>
          }
          subtitle="What you need, and what it may cost."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {NEEDS.map(({ title, body, Icon }) => (
            <li key={title} className="tv-card tv-pillar p-6 sm:p-8">
              <IconTile Icon={Icon} />
              <h3 className="mt-5 text-base font-semibold sm:text-lg">{title}</h3>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
