import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Clock,
  Eye,
  FileText,
  KeyRound,
  Layers,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HiwCta } from "@/components/how-it-works/HiwCta";
import { CloudSecurityHero } from "@/components/solutions/CloudSecurityHero";
import { SecurityCapabilities } from "@/components/solutions/SecurityCapabilities";

export const metadata: Metadata = {
  title: "Cloud Security — Tevico by Comprinno",
  description: "See threats, risky access and exposed storage across every account, and fix them fast.",
};

type Point = { title: string; body: string; Icon: LucideIcon };

const PROBLEMS: Point[] = [
  { title: "Keys nobody rotates", body: "Old access keys stay live long after anyone needs them.", Icon: KeyRound },
  { title: "Threats spread across regions", body: "Findings sit in separate places, so nobody sees the whole picture.", Icon: AlertTriangle },
  { title: "Storage public by mistake", body: "One wrong setting makes private data readable by anyone.", Icon: Eye },
];

const REPORT: Point[] = [
  { title: "Security score", body: "One number for your whole setup.", Icon: ShieldCheck },
  { title: "Score history", body: "See it improve week by week.", Icon: Clock },
  { title: "Categorised findings", body: "By resource, status and severity.", Icon: FileText },
  { title: "Remediation steps", body: "What to do, in plain words.", Icon: Zap },
];

// TODO: link these once the other solution pages exist
const RELATED: (Point & { href: string })[] = [
  { title: "Security Assessment", body: "One report for every finding.", Icon: FileText, href: "#" },
  { title: "Compliances", body: "CIS, SOC 2, ISO 27001 and more.", Icon: Award, href: "#" },
  { title: "Cloud Inventory", body: "Every resource, every region.", Icon: Layers, href: "#" },
];

/** A card with a solid teal icon tile; lifts with the teal shockwave on hover (as on the other internal pages). */
function PointCard({ p, wash = false, children }: { p: Point; wash?: boolean; children?: ReactNode }) {
  return (
    <li
      className={`tv-card tv-pillar flex flex-col p-6 sm:p-8 ${
        wash ? "!bg-[radial-gradient(ellipse_120%_110%_at_0%_100%,rgb(76_203_191/0.22),rgb(76_203_191/0.07)_45%,transparent_75%)]" : ""
      }`}
    >
      <span className="tv-ico tv-ico-solid flex size-11 items-center justify-center bg-primary text-white">
        <p.Icon className="tv-ico-pop size-5" strokeWidth={1.7} aria-hidden />
      </span>
      <h3 className="mt-5 text-base font-semibold sm:text-lg">{p.title}</h3>
      <p className="mt-2 text-sm text-foreground/75">{p.body}</p>
      {children}
    </li>
  );
}

export default function CloudSecurityPage() {
  return (
    <>
      <CloudSecurityHero />

      {/* What goes wrong */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title={
              <>
                What goes <strong>wrong.</strong>
              </>
            }
            subtitle="Three security gaps we see in almost every cloud account."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {PROBLEMS.map((p) => (
              <PointCard key={p.title} p={p} />
            ))}
          </ul>
        </Container>
      </section>

      <SecurityCapabilities />

      {/* Security assessment report */}
      <section id="report" className="scroll-mt-24 py-16 sm:py-24">
        <Container>
          <SectionHeading
            title={
              <>
                Security assessment <strong>report.</strong>
              </>
            }
            subtitle="One consolidated report, scored against CIS and best-practice benchmarks."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REPORT.map((p) => (
              <PointCard key={p.title} p={p} wash />
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <Button href="#" className="px-6">
              Get your free report <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Container>
      </section>

      {/* Related solutions */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title={
              <>
                Related <strong>solutions.</strong>
              </>
            }
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {RELATED.map((p) => (
              <PointCard key={p.title} p={p}>
                <Link
                  href={p.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-secondary underline-offset-4 hover:underline"
                >
                  Know more <ArrowRight className="size-4" aria-hidden />
                </Link>
              </PointCard>
            ))}
          </ul>
        </Container>
      </section>

      <HiwCta />
    </>
  );
}
