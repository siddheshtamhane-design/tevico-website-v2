import type { Metadata } from "next";
import { AlertTriangle, ScanSearch, Zap } from "lucide-react";
import { HiwCta } from "@/components/how-it-works/HiwCta";
import { SecurityAssessmentHero } from "@/components/solutions/SolutionHeroes";
import { AssessmentWindow } from "@/components/solutions/ProductWindows";
import { InProduct, RelatedSolutions, WhatItDoes, type Point } from "@/components/solutions/SolutionSections";

export const metadata: Metadata = {
  title: "Security Assessment — Tevico by Comprinno",
  description: "One consolidated report of every finding, by resource, status and severity.",
};

const DOES: Point[] = [
  { title: "Standard and advanced checks", body: "250+ checks across every account and region.", Icon: ScanSearch },
  { title: "Prioritised findings", body: "A severity and a control behind every finding.", Icon: AlertTriangle },
  { title: "Remediation plan", body: "Plain steps to fix each one.", Icon: Zap },
];

export default function SecurityAssessmentPage() {
  return (
    <>
      <SecurityAssessmentHero />
      <WhatItDoes points={DOES} subtitle="A full security check of your cloud, in one report you can act on." />
      <InProduct notes={["Security score with history", "Findings by severity", "Export the full report"]}>
        <AssessmentWindow />
      </InProduct>
      <RelatedSolutions current="Security Assessment" />
      <HiwCta />
    </>
  );
}
