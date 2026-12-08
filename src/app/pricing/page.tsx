import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PricingHero } from "@/components/pricing/PricingHero";
import { HiwCta } from "@/components/how-it-works/HiwCta";
import { Plans } from "@/components/pricing/Plans";
import { WhyManaged } from "@/components/pricing/WhyManaged";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "Pricing — Tevico by Comprinno",
  description:
    "Simple pricing, start free. Software plans for your team, and managed services when you want Comprinno to run it with you.",
};


export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <Plans />
      <WhyManaged />
      <Faq
        eyebrow="FAQ"
        title={
          <>
            Have any <strong>doubts?</strong>
          </>
        }
        subtitle="We have all the answers."
        footer={
          <div className="tv-card tv-pillar mx-auto mt-10 flex max-w-3xl flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg">
                Need <strong className="font-bold text-secondary">assistance?</strong>
              </p>
              <p className="mt-1 text-sm text-foreground/75">Our team is ready to help with expert guidance, prompt responses and solutions.</p>
            </div>
            <Link
              href="mailto:connect@tevi.co"
              className="tv-ico-hover inline-flex min-h-11 shrink-0 items-center gap-2 rounded-tv tv-btn bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Contact us <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        }
      />
      <HiwCta />
    </>
  );
}
