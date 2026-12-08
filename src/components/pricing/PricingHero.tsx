"use client";

import { ArrowRight, Box, Gift, HeartHandshake, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HiwHero } from "@/components/how-it-works/HiwHero";

// What the diamond shows in turn on the Pricing page
const STAGES = [
  { label: "Software", caption: "Plans your team runs itself.", Icon: Box },
  { label: "Start free", caption: "Collaborator and Basic cost nothing.", Icon: Gift },
  { label: "Premium", caption: "Full insights and automation.", Icon: TrendingUp },
  { label: "Managed", caption: "Comprinno runs it with you.", Icon: HeartHandshake },
];

export function PricingHero() {
  return (
    <HiwHero
      crumb="Pricing"
      title={
        <>
          Simple pricing. <strong className="block font-bold text-secondary">Start free.</strong>
        </>
      }
      subtitle="Software plans for your team, and managed services when you want Comprinno to run it with you."
      actions={
        <>
          <Button href="#plans" className="px-6">
            Start free <ArrowRight className="size-4" aria-hidden />
          </Button>
          <Button href="mailto:connect@tevi.co" variant="outline">
            Talk to sales
          </Button>
        </>
      }
      stages={STAGES}
    />
  );
}
