import type { Metadata } from "next";
import { Award, Eye, FileText } from "lucide-react";
import { HiwCta } from "@/components/how-it-works/HiwCta";
import { CompliancesHero } from "@/components/solutions/SolutionHeroes";
import { ComplianceWindow } from "@/components/solutions/ProductWindows";
import { InProduct, RelatedSolutions, WhatItDoes, type Point } from "@/components/solutions/SolutionSections";

export const metadata: Metadata = {
  title: "Compliances — Tevico by Comprinno",
  description: "Track your posture against CIS, SOC 2, ISO 27001, HIPAA, GDPR and more.",
};

const DOES: Point[] = [
  { title: "20+ standards", body: "From CIS benchmarks to SOC 2 and HIPAA.", Icon: Award },
  { title: "Continuous checks", body: "Know the moment something drifts.", Icon: Eye },
  { title: "Audit-ready reports", body: "Evidence your auditors can use.", Icon: FileText },
];

export default function CompliancesPage() {
  return (
    <>
      <CompliancesHero />
      <WhatItDoes points={DOES} subtitle="Every standard you answer to, checked against your cloud all the time." />
      <InProduct notes={["Pass and fail by control", "Evidence by resource", "Checks support compliance; they do not certify it"]}>
        <ComplianceWindow />
      </InProduct>
      <RelatedSolutions current="Compliances" />
      <HiwCta />
    </>
  );
}
