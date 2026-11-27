import type { Metadata } from "next";
import { HiwHero } from "@/components/how-it-works/HiwHero";
import { FiveSteps } from "@/components/how-it-works/FiveSteps";
import { BeforeYouStart } from "@/components/how-it-works/BeforeYouStart";
import { AccessModel } from "@/components/how-it-works/AccessModel";
import { GuideVideos } from "@/components/how-it-works/GuideVideos";
import { HiwCta } from "@/components/how-it-works/HiwCta";
import { Faq, type FaqItem } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "How it works — Tevico by Comprinno",
  description:
    "Connect your cloud accounts once. Tevico monitors, reports and helps you act, around the clock. Read-only access to start.",
};

// Questions from the lo-fi page; answers condensed from the homepage FAQ.
const FAQS: FaqItem[] = [
  {
    q: "What is Tevico?",
    a: ["A cloud governance platform for cost, security, inventory and automation, built by Comprinno."],
  },
  {
    q: "What will logging cost on my cloud account?",
    a: [
      "Usually very little. Most insights come from data your cloud provider already collects, such as billing reports and security findings.",
      "The cost of the services that produce this data depends on how you configure them. You switch those services on yourself; Tevico never changes these settings.",
    ],
  },
  {
    q: "Is Tevico safe for regulated industries?",
    a: [
      "Yes. Tevico works from the metadata of your cloud account and can never read the data inside your systems. For example, it can tell you that a storage volume is unused and what it costs, but it cannot open the volume.",
    ],
  },
  {
    q: "Does Tevico access my code?",
    a: ["No. Tevico has no access to your code, so your intellectual property stays with you."],
  },
  {
    q: "Can I use Tevico for CI/CD or infrastructure orchestration?",
    a: [
      "No. Tevico is a cloud governance platform. For CI/CD, tools like Jenkins, GitLab or CircleCI are a better fit; for orchestration, tools like Terraform, CloudFormation or Pulumi.",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <HiwHero />
      <FiveSteps />
      <BeforeYouStart />
      <AccessModel />
      <GuideVideos />
      <Faq items={FAQS} className="border-t border-border" />
      <HiwCta />
    </>
  );
}
