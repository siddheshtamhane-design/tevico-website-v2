"use client";

import { ArrowRight, Award, ClipboardCheck, FileCheck, FileText, Lock, ListChecks, ScanSearch, ShieldCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HiwHero } from "@/components/how-it-works/HiwHero";

// The heroes for the Security Assessment and Compliances pages: the same diamond hero as every internal page.

const ASSESSMENT_STAGES = [
  { label: "Checks", caption: "250+ checks, every account.", Icon: ScanSearch },
  { label: "Findings", caption: "Ranked by severity.", Icon: ListChecks },
  { label: "Fixes", caption: "Plain steps for each one.", Icon: Wrench },
  { label: "Report", caption: "Audit-ready in minutes.", Icon: FileText },
];

export function SecurityAssessmentHero() {
  return (
    <HiwHero
      crumb="Solutions · Security Assessment"
      title={
        <>
          Security <strong className="font-bold text-secondary">Assessment</strong>
        </>
      }
      subtitle="One consolidated report of every finding, by resource, status and severity."
      actions={
        <Button href="#" className="px-6">
          Create free account <ArrowRight className="size-4" aria-hidden />
        </Button>
      }
      stages={ASSESSMENT_STAGES}
    />
  );
}

const COMPLIANCE_STAGES = [
  { label: "CIS", caption: "Benchmarks checked all the time.", Icon: ShieldCheck },
  { label: "SOC 2", caption: "Controls mapped for you.", Icon: ClipboardCheck },
  { label: "ISO 27001", caption: "Drift spotted the moment it happens.", Icon: Award },
  { label: "HIPAA & GDPR", caption: "Evidence ready for your auditors.", Icon: Lock },
  { label: "Report", caption: "Pass and fail, by control.", Icon: FileCheck },
];

export function CompliancesHero() {
  return (
    <HiwHero
      crumb="Solutions · Compliances"
      title={<strong className="font-bold text-secondary">Compliances</strong>}
      subtitle="Track your posture against CIS, SOC 2, ISO 27001, HIPAA, GDPR and more."
      actions={
        <Button href="#" className="px-6">
          Create free account <ArrowRight className="size-4" aria-hidden />
        </Button>
      }
      stages={COMPLIANCE_STAGES}
    />
  );
}
