"use client";

import { ArrowRight, Bell, KeyRound, Radar, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HiwHero } from "@/components/how-it-works/HiwHero";

// What the diamond shows in turn on the Cloud Security page
const STAGES = [
  { label: "Threats", caption: "Spotted across every account.", Icon: Radar },
  { label: "Access keys", caption: "Risky access found before it is used.", Icon: KeyRound },
  { label: "Alerts", caption: "Sent to where your team works.", Icon: Bell },
  { label: "Fixes", caption: "Closed, then checked again.", Icon: Wrench },
];

export function CloudSecurityHero() {
  return (
    <HiwHero
      crumb="Solutions · Cloud Security"
      title={
        <>
          Cloud <strong className="font-bold text-secondary">Security</strong>
        </>
      }
      subtitle="See threats, risky access and exposed storage across every account, and fix them fast."
      actions={
        <>
          <Button href="#" className="px-6">
            Create free account <ArrowRight className="size-4" aria-hidden />
          </Button>
          <Button href="#report" variant="outline">
            Get a free security assessment
          </Button>
        </>
      }
      stages={STAGES}
    />
  );
}
