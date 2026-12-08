import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tear } from "@/components/ui/Tear";

// Content from the live FAQ on https://tevi.co (typos corrected).
// Each answer is a list of paragraphs.
export type FaqItem = { q: string; a: string[] };

const FAQS: FaqItem[] = [
  {
    q: "What is Tevico?",
    a: [
      "Tevico is a cloud governance platform for your AWS cloud. With Tevico, you get guidance on cloud financial management, security management, inventory management and much more that is crucial for your AWS governance. Tevico also has automation features that let you automate your cloud management workflows.",
    ],
  },
  {
    q: "What is cloud governance?",
    a: [
      "Cloud governance refers to the set of policies, procedures, and controls that organisations establish to manage and regulate their cloud computing environment effectively. It’s a crucial aspect of cloud management that ensures the responsible and compliant use of cloud resources while optimising costs, security, and performance.",
      "Effective cloud governance helps organisations maintain control over their cloud environment, minimise security vulnerabilities, prevent excessive costs, and ensure compliance with regulations. It’s especially important as organisations scale up their cloud usage and need to balance agility with responsible management.",
    ],
  },
  {
    q: "I already get a lot of dashboards from AWS. How is Tevico a value add?",
    a: [
      "You certainly get a lot of dashboards from AWS, and they are very useful in managing your AWS account. However, a lot of data is still untapped by these dashboards. A large part of it is stored in S3 buckets, like the AWS Cost & Usage Report (CUR), or held in data sources like AWS Security Hub.",
      "Analysed carefully, this data gives you numerous actionable insights on Cost, Security, Reliability, Performance, Operational Excellence and Sustainability. Tevico brings out these actionable insights for better cloud governance.",
    ],
  },
  {
    q: "What will the AWS infrastructure cost be to enable the logging Tevico needs?",
    a: [
      "A large part of the insights comes from data collected in S3 buckets, like the Cost and Usage Report (CUR), or from data sources AWS already provides, like Security Hub. The cost of these should not be significant.",
      "However, the cost of the services contributing data (stored on S3 or sourced to Security Hub) may vary depending on how those services are configured. Tevico does not influence these configurations.",
      "For example, Tevico advises activating Security Hub to tap its data, which in turn uses AWS Config to collect it. However, Security Hub and AWS Config rules are activated by you through the AWS console. Tevico has no code to activate any service or related configuration.",
    ],
  },
  {
    q: "We are in a highly regulated industry. How safe is it to use Tevico?",
    a: [
      "Tevico’s insights are based on the metadata of your AWS cloud. In no scenario can Tevico access your data in the cloud, so it is safe for regulated setups.",
      "For example, Tevico can tell you how many EBS volumes are unused and how much money is wasted paying for unused storage, because this can be derived from your AWS account’s metadata. However, Tevico can never access the data stored on your EBS volumes. The same applies to every other AWS service.",
    ],
  },
  {
    q: "What insights does Tevico have on my code?",
    a: [
      "None. Tevico’s insights are based on the metadata of your AWS cloud, and in no scenario can Tevico access your code. With Tevico, there is no threat to your intellectual property (IP).",
    ],
  },
  {
    q: "Can I set up CI/CD pipelines using Tevico?",
    a: [
      "Tevico is a cloud governance platform for your AWS cloud and is not built for CI/CD. There are many popular open source and commercial tools for this, like Jenkins, GitLab, CircleCI and Bamboo.",
    ],
  },
  {
    q: "Can I do AWS infrastructure orchestration using Tevico?",
    a: [
      "Tevico is a cloud governance platform for your AWS cloud and is not built for infrastructure orchestration. There are many popular open source and commercial tools for this, like CloudFormation, Terraform and Pulumi.",
    ],
  },
];

// Structured data so search engines can show these as FAQ rich results.
const toJsonLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join("\n\n") },
  })),
});

/** FAQ accordion. Defaults to the homepage questions; other pages pass their own `items`. */
type FaqProps = { items?: FaqItem[]; className?: string; eyebrow?: string; title?: ReactNode; subtitle?: ReactNode; footer?: ReactNode; seam?: boolean };

export function Faq({
  items = FAQS,
  className = "",
  eyebrow = "FAQ",
  title = (
    <>
      Questions, <strong>answered.</strong>
    </>
  ),
  subtitle,
  footer,
  seam = false,
}: FaqProps) {
  const faqJsonLd = toJsonLd(items);
  return (
    <section id="faq" className={`relative isolate py-16 sm:py-24 ${className}`}>
      {seam && <Tear />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="mx-auto mt-10 max-w-3xl border-t border-border">
          {items.map((f) => (
            // name="faq" makes it an exclusive accordion: opening one closes the others
            <details key={f.q} name="faq" className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold transition-colors hover:text-secondary group-open:text-secondary sm:py-5 sm:text-base [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-20 text-secondary transition duration-200 group-open:rotate-45 group-open:bg-primary group-open:text-primary-foreground">
                  <Plus className="size-3.5" aria-hidden />
                </span>
              </summary>
              <div className="space-y-3 pb-6 pr-4 text-sm leading-relaxed text-foreground/85 sm:text-[15px] sm:pr-12">
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
        {footer ?? (
        <p className="mt-8 text-center text-sm text-muted">
          Still have a question?{" "}
          <Link href="mailto:connect@tevi.co" className="inline-flex min-h-11 items-center gap-1 font-semibold text-secondary underline">
            Talk to us <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </p>
        )}
      </Container>
    </section>
  );
}
