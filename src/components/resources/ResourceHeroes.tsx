"use client";

import { BookOpen, ClipboardCheck, FileText, Lightbulb, ShieldCheck, TrendingUp } from "lucide-react";
import { HiwHero } from "@/components/how-it-works/HiwHero";

/* Internal-page heroes for Resources, in the same layout as How it works and Pricing. */

export function CaseStudiesHero() {
  return (
    <HiwHero
      crumb="Resources · Case studies"
      title={
        <>
          Case <strong className="font-bold text-secondary">studies</strong>
        </>
      }
      subtitle="How teams cut cloud cost, closed security gaps and stayed compliant with Tevico."
      actions={null}
      stages={[
        { label: "Results", caption: "The numbers that moved.", Icon: TrendingUp },
        { label: "Security", caption: "Gaps found and closed.", Icon: ShieldCheck },
        { label: "Compliance", caption: "Audit-ready, every day.", Icon: ClipboardCheck },
      ]}
    />
  );
}

export function BlogsHero() {
  return (
    <HiwHero
      crumb="Resources · Blogs"
      title={<strong className="font-bold text-secondary">Blogs</strong>}
      subtitle="Practical guides on cloud cost, security and operations."
      actions={null}
      stages={[
        { label: "Guides", caption: "Step-by-step how-tos.", Icon: BookOpen },
        { label: "Insights", caption: "What we learn running clouds.", Icon: Lightbulb },
        { label: "Product", caption: "What is new in Tevico.", Icon: FileText },
      ]}
    />
  );
}
