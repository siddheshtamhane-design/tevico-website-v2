import type { Metadata } from "next";
import { ClipboardCheck, Car, Globe, HeartPulse, Headphones, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CaseStudiesHero } from "@/components/resources/ResourceHeroes";
import { FeaturedCard, GuidesSignup, ResourceCard } from "@/components/resources/Cards";
import { ClimateArt, ComplianceArt, ElectronicsArt, HealthcareCostArt, HealthPlatformArt, TelematicsArt } from "@/components/resources/CaseArt";

export const metadata: Metadata = {
  title: "Case studies — Tevico by Comprinno",
  description: "How teams cut cloud cost, closed security gaps and stayed compliant with Tevico.",
};

// Titles from the lo-fi Case studies page (Nov 2026). TODO: link each card to its story.
const STUDIES = [
  { title: "Security visibility and continuous compliance for an AI telematics provider", Icon: Car, art: <TelematicsArt /> },
  { title: "Security posture and scalable governance for a consumer electronics brand", Icon: Headphones, art: <ElectronicsArt /> },
  { title: "Governance, security and cost visibility for an oral health platform", Icon: HeartPulse, art: <HealthPlatformArt /> },
  { title: "Web app security and compliance at scale for a climate intelligence platform", Icon: Globe, art: <ClimateArt /> },
  { title: "Cloud cost efficiency for an AI-driven healthcare company", Icon: ClipboardCheck, art: <HealthcareCostArt /> },
];

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <section className="py-16 sm:py-20">
        <Container>
          <FeaturedCard
            kicker="Case study · Featured"
            title="Driving compliance with Tevico: a success story with Mantle Labs"
            body="How a growing team reached ISO 27001 and SOC 2 readiness with continuous checks."
            cta="Read the story"
            Icon={Award}
            art={<ComplianceArt />}
          />
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STUDIES.map((s) => (
              <ResourceCard key={s.title} kicker="Case study" title={s.title} Icon={s.Icon} art={s.art} />
            ))}
          </div>
        </Container>
      </section>
      <GuidesSignup />
    </>
  );
}
