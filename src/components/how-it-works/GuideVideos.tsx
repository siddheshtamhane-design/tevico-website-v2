import Link from "next/link";
import { Play } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// TODO: add the video links and running times ("[N] min") once the videos are recorded.
const VIDEOS = [
  { title: "Onboard Tevico", length: "[N] min", href: "#" },
  { title: "Create the Tevico stack", length: "[N] min", href: "#" },
  { title: "Update the Tevico stack", length: "[N] min", href: "#" },
  { title: "List your stacks", length: "[N] min", href: "#" },
];

export function GuideVideos() {
  return (
    <section className="border-t border-border py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Setup guides"
          title={
            <>
              We are here to <strong>guide you.</strong>
            </>
          }
          subtitle="Short videos for every setup step."
        />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6 lg:grid-cols-4">
          {VIDEOS.map((v) => (
            <li key={v.title}>
              <Link href={v.href} className="group block">
                <div className="tv-card tv-card-hover flex aspect-video items-center justify-center bg-surface">
                  <span className="flex size-11 items-center justify-center rounded-full bg-background text-secondary ring-1 ring-border transition group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary">
                    <Play className="ml-0.5 size-4 fill-current" aria-hidden />
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold group-hover:text-secondary">{v.title}</p>
                <p className="mt-0.5 text-xs text-muted">{v.length}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
