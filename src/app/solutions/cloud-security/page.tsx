import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Eye,
  FileText,
  KeyRound,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HiwCta } from "@/components/how-it-works/HiwCta";
import { CloudSecurityHero } from "@/components/solutions/CloudSecurityHero";
import { SecurityCapabilities } from "@/components/solutions/SecurityCapabilities";
import { PointCard, RelatedSolutions, type Point } from "@/components/solutions/SolutionSections";

export const metadata: Metadata = {
  title: "Cloud Security — Tevico by Comprinno",
  description: "See threats, risky access and exposed storage across every account, and fix them fast.",
};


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

export default function CloudSecurityPage() {
  return (
    <>
      <CloudSecurityHero />

      {/* What goes wrong */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="The problem"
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
            eyebrow="Report"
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
            <Button href="/solutions/security-assessment" className="px-6">
              Get your free report <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Container>
      </section>

      <RelatedSolutions current="Cloud Security" />

      <HiwCta />
    </>
  );
}
