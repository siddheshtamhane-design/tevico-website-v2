"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, CircleCheck, HeartHandshake, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";

/* Plan content from the lo-fi pricing page (Nov 2026). */
type Plan = {
  name: string;
  monthly: number;
  annual?: { perMonth: number; billed: string; note: string };
  blurb: string;
  lead: string; // "Includes" / "Everything in X, plus"
  features: string[];
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Collaborator",
    monthly: 0,
    blurb: "For people invited to another team’s Tevico.",
    lead: "Includes",
    features: [
      "Access other teams’ Tevico accounts, with role-based access",
      "Audit logs kept for 180 days",
      "Architecture review with limited blueprints",
    ],
  },
  {
    name: "Basic",
    monthly: 0,
    blurb: "Essential cost and security insights, free.",
    lead: "Everything in Collaborator, plus",
    features: [
      "Compute optimisation (right-sizing count)",
      "Essential cost dashboard",
      "Access-key age: up to 5 keys past rotation",
      "Threat findings from the last 24 hours",
      "Storage bucket access: public, private or potentially private",
      "Standard security reports: CIS, NIST, PCI DSS and tagging",
      "Architecture review with free blueprints",
      "On-demand services: SecOps, DevSecOps and more",
      "Up to 5 users",
    ],
  },
  {
    name: "Premium",
    monthly: 500,
    annual: { perMonth: 417, billed: "$5,000 billed yearly", note: "Save $1,000" },
    blurb: "Full insights, recommendations and automation.",
    lead: "Everything in Basic, plus",
    featured: true,
    features: [
      "Savings on storage, containers, databases, reservations and savings plans",
      "Compute right-sizing with cost after resize",
      "Access-key age insights with your own rotation limits",
      "Full cost dashboard: budgets, tag explorer, recommendations",
      "Security dashboard for 20+ standards, incl. SOC 2, GDPR, HIPAA, RBI-CSF, SEBI CAF",
      "Inventory across all enabled regions",
      "Full storage bucket access analysis: name, region, access level",
      "Threat findings with severity and fix links",
      "Access analyser findings by region",
      "Workflow automation: auto-healing, scheduled jobs, manual actions",
      "Scheduled compute backups, keeping the last n",
      "Threat, identity and compute alerts in Slack and Jira",
      "Custom metrics and action logs",
      "Architecture review with all blueprints",
      "Compute coverage: on-demand, reserved and spot",
      "Cost comparison and trends: daily, hourly, custom ranges",
      "Up to 100 collaborators",
    ],
  },
];

/* Compare all features: true = included, false = not, text = included with that detail */
type Cell = boolean | string;
const COMPARE: { feature: string; cells: [Cell, Cell, Cell] }[] = [
  { feature: "Access other teams’ accounts (role-based)", cells: [true, true, true] },
  { feature: "Audit logs (180 days)", cells: [true, true, true] },
  { feature: "Architecture review", cells: ["Limited blueprints", "Free blueprints", "All blueprints"] },
  { feature: "Users", cells: ["—", "Up to 5", "Up to 100 collaborators"] },
  { feature: "Compute optimisation", cells: [false, "Right-sizing count", "Right-sizing with cost after resize"] },
  { feature: "Cost dashboard", cells: [false, "Essential", "Full: budgets, tag explorer, recommendations"] },
  { feature: "Access-key age", cells: [false, "Up to 5 keys past rotation", "Your own rotation limits"] },
  { feature: "Threat findings", cells: [false, "Last 24 hours", "With severity and fix links"] },
  { feature: "Storage bucket access", cells: [false, "Public, private or potentially private", "Full analysis: name, region, access level"] },
  { feature: "Security reports", cells: [false, "CIS, NIST, PCI DSS, tagging", "20+ standards incl. SOC 2, GDPR, HIPAA, RBI-CSF, SEBI CAF"] },
  { feature: "On-demand services (SecOps, DevSecOps…)", cells: [false, true, true] },
  { feature: "Savings: storage, containers, databases, reservations, savings plans", cells: [false, false, true] },
  { feature: "Inventory across all enabled regions", cells: [false, false, true] },
  { feature: "Access analyser findings by region", cells: [false, false, true] },
  { feature: "Workflow automation", cells: [false, false, true] },
  { feature: "Scheduled compute backups", cells: [false, false, true] },
  { feature: "Alerts in Slack and Jira", cells: [false, false, true] },
  { feature: "Custom metrics and action logs", cells: [false, false, true] },
  { feature: "Compute coverage: on-demand, reserved, spot", cells: [false, false, true] },
  { feature: "Cost comparison and trends", cells: [false, false, true] },
];

// TODO: replace with the real Managed Services plans and prices once they are final.
const MSP_POINTS = [
  "Everything in Premium",
  "A dedicated Comprinno team, round the clock",
  "Proactive monitoring, issues fixed before they affect you",
  "Tailored solutions and continuous optimisation",
  "Monthly reviews and reports",
];

function Toggle<T extends string>({ value, options, onChange, label }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex bg-background p-1 ring-1 ring-border">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={`min-h-10 px-4 text-sm font-semibold transition-colors ${value === o.id ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:text-secondary"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function PlanCard({ plan, annual }: { plan: Plan; annual: boolean }) {
  const price = annual && plan.annual ? plan.annual.perMonth : plan.monthly;
  return (
    <article
      className={`tv-card tv-pillar tv-pillar-loop flex flex-col p-6 sm:p-7 ${plan.featured ? "tv-pillar-mix ring-2 ring-primary lg:-my-3 lg:py-10" : ""}`}
    >
      {plan.featured && (
        <span className="mb-3 self-start bg-[linear-gradient(90deg,var(--primary)_0%,var(--primary)_55%,#0088F8_100%)] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
          Recommended
        </span>
      )}
      <h3 className="text-lg font-bold">{plan.name}</h3>
      <p className="mt-2 flex items-baseline gap-1.5">
        <span className="text-4xl font-bold tracking-tight">${price}</span>
        <span className="text-sm text-muted">/ month</span>
      </p>
      {annual && plan.annual ? (
        <p className="mt-1 text-xs font-medium text-secondary">
          {plan.annual.billed} · {plan.annual.note}
        </p>
      ) : (
        <p className="mt-1 text-xs text-transparent" aria-hidden>
          .
        </p>
      )}
      <p className="mt-3 text-sm text-foreground/80">{plan.blurb}</p>
      <Link
        href="#"
        className={`mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-tv text-sm font-semibold transition-colors ${
          plan.featured ? "tv-btn bg-primary text-primary-foreground" : "ring-1 ring-inset ring-border hover:bg-info-20"
        }`}
      >
        Create account
      </Link>
      <p className="mt-6 border-t border-border pt-5 text-xs font-bold">{plan.lead}</p>
      <ul className="mt-3 space-y-2.5 text-sm">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <CircleCheck className="tv-ico-pop mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
}

function CellView({ c }: { c: Cell }) {
  if (c === true) return <Check className="mx-auto size-4 text-primary" strokeWidth={3} aria-label="Included" />;
  if (c === false) return <Minus className="mx-auto size-4 text-subtle" aria-label="Not included" />;
  return <span className="text-xs">{c}</span>;
}

export function Plans() {
  const [kind, setKind] = useState<"saas" | "msp">("saas");
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [compare, setCompare] = useState(false);
  const annual = billing === "annual";

  return (
    <section id="plans" className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-center gap-4">
          <Toggle
            label="Plan type"
            value={kind}
            onChange={setKind}
            options={[
              { id: "saas", label: "Software as a Service (SaaS)" },
              { id: "msp", label: "Managed Services Plans (MSP)" },
            ]}
          />
          {kind === "saas" && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Toggle
                label="Billing"
                value={billing}
                onChange={setBilling}
                options={[
                  { id: "monthly", label: "Monthly" },
                  { id: "annual", label: "Annual" },
                ]}
              />
              <span className="text-xs text-muted">Premium billed yearly: $5,000 instead of $6,000</span>
            </div>
          )}
        </div>

        {kind === "saas" ? (
          <>
            <div className="mt-12 grid items-start gap-5 lg:grid-cols-3">
              {PLANS.map((p) => (
                <PlanCard key={p.name} plan={p} annual={annual} />
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <button
                type="button"
                aria-expanded={compare}
                aria-controls="compare"
                onClick={() => setCompare((v) => !v)}
                className="tv-ico-hover inline-flex min-h-11 items-center gap-2 rounded-tv bg-background px-5 text-sm font-semibold ring-1 ring-inset ring-border transition-colors hover:bg-info-20"
              >
                {compare ? "Hide comparison" : "Compare all features"}
                <ChevronDown className={`size-4 transition-transform ${compare ? "rotate-180" : ""}`} aria-hidden />
              </button>
            </div>

            {compare && (
              <div id="compare" className="tv-card animate-fade-up mt-8 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-surface">
                    <tr>
                      <th className="p-4 font-semibold">Feature</th>
                      {PLANS.map((p) => (
                        <th key={p.name} className={`w-1/5 p-4 text-center font-semibold ${p.featured ? "text-secondary" : ""}`}>
                          {p.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {COMPARE.map((r) => (
                      <tr key={r.feature} className="transition-colors hover:bg-info-20">
                        <td className="p-4 text-foreground/90">{r.feature}</td>
                        {r.cells.map((c, i) => (
                          <td key={i} className="p-4 text-center">
                            <CellView c={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <article className="tv-card tv-pillar tv-pillar-loop mx-auto mt-12 grid max-w-4xl gap-8 p-6 sm:p-10 md:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="tv-ico tv-ico-solid flex size-11 items-center justify-center bg-primary text-white">
                <HeartHandshake className="tv-ico-pop size-5" strokeWidth={1.7} aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-bold">Managed Services</h3>
              <p className="mt-2 text-sm text-foreground/80">
                Comprinno’s team runs Tevico with you, so your cloud is looked after end to end.
              </p>
              <p className="mt-4 text-2xl font-bold">Tailored pricing</p>
              <Link href="mailto:connect@tevi.co" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-tv tv-btn bg-primary px-5 text-sm font-semibold text-primary-foreground">
                Talk to sales <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <ul className="space-y-3 text-sm">
              {MSP_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CircleCheck className="tv-ico-pop mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        )}
      </Container>
    </section>
  );
}
