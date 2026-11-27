import { ChartColumn, Clock, Lock, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// TODO: confirm the connect time with the product team, then replace "[N]".
const NEEDS: { title: string; body: string; Icon: LucideIcon }[] = [
  { title: "Access", body: "An admin who can create a read-only role in your cloud account.", Icon: Lock },
  { title: "Time", body: "About [N] minutes to connect your first account.", Icon: Clock },
  { title: "Cost", body: "Provider-side logging usually costs little and depends on your settings.", Icon: ChartColumn },
];

export function BeforeYouStart() {
  return (
    <section className="border-t border-border py-16 sm:py-24">
      <Container>
        <SectionHeading
          title={
            <>
              Before you <strong>start.</strong>
            </>
          }
          subtitle="What you need, and what it may cost."
        />
        <ul className="tv-card mt-12 grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {NEEDS.map(({ title, body, Icon }) => (
            <li key={title} className="p-6 sm:p-8">
              <span className="flex size-10 items-center justify-center rounded-tv bg-primary-20 text-secondary">
                <Icon className="size-4.5" aria-hidden />
              </span>
              <h3 className="mt-5 text-base font-semibold sm:text-lg">{title}</h3>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
