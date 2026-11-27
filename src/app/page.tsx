import { Hero } from "@/components/sections/Hero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { OpsSimplified } from "@/components/sections/OpsSimplified";
import { PlatformTabs } from "@/components/sections/PlatformTabs";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Outcomes } from "@/components/sections/Outcomes";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <OpsSimplified />
      <PlatformTabs />
      <HowItWorks />
      <Outcomes />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
