import type { ReactNode } from "react";
import { AlertTriangle, Check, CircleCheck, Database, KeyRound, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/*
 * "How Tevico helps" on the Cloud Security page: four capabilities, each beside a small app window that
 * shows it working (bars fill, badges pop, checks tick — looping). Tevico teal, Comprinno blue for what
 * needs attention.
 */

/** A small app window: three dots and an address bar, then the content. Lifts with the teal shockwave on hover. */
function AppWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="tv-card tv-pillar overflow-hidden !p-0">
      <div className="flex items-center gap-2 border-b border-primary-20 bg-primary-20/50 px-4 py-2.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-primary-50" />
          ))}
        </span>
        <span className="ml-2 truncate text-[11px] font-semibold text-secondary">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

/* 01 — Access key age: keys past their rotation limit, and who owns them */
const KEYS = [
  { who: "deploy-bot", age: 214, over: true },
  { who: "ci-runner", age: 131, over: true },
  { who: "a.mehta", age: 42, over: false },
  { who: "analytics", age: 12, over: false },
];
function KeyAgeWindow() {
  return (
    <AppWindow title="Access keys · rotation limit 90 days">
      <ul className="divide-y divide-primary-20">
        {KEYS.map((k, i) => (
          <li key={k.who} className="flex items-center gap-3 py-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-20 text-secondary">
              <User className="size-4" strokeWidth={1.8} />
            </span>
            <span className="w-24 shrink-0 text-xs font-semibold">{k.who}</span>
            <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-primary-20">
              <span
                className={`tv-sv-fill absolute inset-y-0 left-0 rounded-full ${k.over ? "bg-[#0088F8]" : "bg-primary"}`}
                style={{ width: `${Math.min(100, (k.age / 220) * 100)}%`, animationDelay: `${i * 0.25}s` }}
              />
            </span>
            <span className={`w-16 shrink-0 text-right text-[11px] font-bold ${k.over ? "text-[#0068C0]" : "text-secondary"}`}>{k.age} days</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-[#0068C0]">
        <KeyRound className="size-3.5" /> 2 keys over the limit · owners notified
      </p>
    </AppWindow>
  );
}

/* 02 — Threat findings: every region in one list, grouped by severity */
const SEVERITY = [
  { label: "Critical", n: 12, tone: "bg-secondary" },
  { label: "High", n: 8, tone: "bg-[#0088F8]" },
  { label: "Medium", n: 5, tone: "bg-primary" },
  { label: "Low", n: 3, tone: "bg-primary-50" },
];
function ThreatWindow() {
  return (
    <AppWindow title="Threat findings · all regions">
      <ul className="space-y-3">
        {SEVERITY.map((s, i) => (
          <li key={s.label} className="flex items-center gap-3">
            <span className="w-16 shrink-0 text-xs font-semibold">{s.label}</span>
            <span className="relative h-3 flex-1 overflow-hidden rounded-full bg-primary-20">
              <span className={`tv-sv-fill absolute inset-y-0 left-0 rounded-full ${s.tone}`} style={{ width: `${(s.n / 12) * 100}%`, animationDelay: `${i * 0.2}s` }} />
            </span>
            <span className="w-6 shrink-0 text-right text-xs font-bold text-secondary">{s.n}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["us-east-1", "eu-west-1", "ap-south-1", "+ 9 regions"].map((r) => (
          <span key={r} className="bg-primary-20 px-2 py-1 text-[10px] font-semibold text-secondary">
            {r}
          </span>
        ))}
      </div>
    </AppWindow>
  );
}

/* 03 — Storage access: which buckets are public, private or maybe-private */
const BUCKETS = [
  { name: "prod-backups", status: "Public" },
  { name: "app-logs", status: "Private" },
  { name: "shared-assets", status: "Maybe" },
  { name: "invoices", status: "Private" },
] as const;
const CHIP = {
  Public: "bg-[#0088F8] text-white",
  Private: "bg-primary-20 text-secondary ring-1 ring-inset ring-primary-50",
  Maybe: "border border-dashed border-[#0088F8]/60 bg-background text-[#0068C0]",
};
function StorageWindow() {
  return (
    <AppWindow title="Storage buckets · access">
      <ul className="divide-y divide-primary-20">
        {BUCKETS.map((b, i) => (
          <li key={b.name} className="flex items-center gap-3 py-2.5">
            <Database className="size-4 shrink-0 text-secondary" strokeWidth={1.8} />
            <span className="flex-1 text-xs font-semibold">{b.name}</span>
            <span
              className={`tv-sv-tick inline-flex w-16 justify-center px-2 py-1 text-[10px] font-bold ${CHIP[b.status]}`}
              style={{ animationDelay: `${0.2 + i * 0.3}s` }}
            >
              {b.status}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] font-semibold text-secondary">One click opens the bucket to fix it →</p>
    </AppWindow>
  );
}

/* 04 — Access review: policies scored against best practice, external sharing spotted */
const POLICIES = [
  { name: "IAM admin policy", ok: true },
  { name: "Cross-account role", ok: false },
  { name: "S3 bucket policy", ok: true },
  { name: "KMS key policy", ok: true },
];
function ReviewWindow() {
  return (
    <AppWindow title="Access review · best practice">
      <ul className="divide-y divide-primary-20">
        {POLICIES.map((p, i) => (
          <li key={p.name} className="flex items-center gap-3 py-2.5">
            <span
              className={`tv-sv-tick flex size-6 shrink-0 items-center justify-center rounded-full ${p.ok ? "bg-primary text-white" : "bg-[#E1F0FF] text-[#0068C0]"}`}
              style={{ animationDelay: `${0.3 + i * 0.4}s` }}
            >
              {p.ok ? <Check className="size-3.5" strokeWidth={3} /> : <AlertTriangle className="size-3.5" strokeWidth={2.2} />}
            </span>
            <span className="flex-1 text-xs font-semibold">{p.name}</span>
            <span className={`text-[11px] font-bold ${p.ok ? "text-secondary" : "text-[#0068C0]"}`}>{p.ok ? "Passes" : "Shared externally"}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between bg-primary-20 px-3 py-2">
        <span className="text-[11px] font-semibold text-secondary">Policy score</span>
        <span className="text-sm font-bold text-secondary">92 / 100</span>
      </div>
    </AppWindow>
  );
}

const CAPS = [
  {
    title: "Access key age",
    body: "See every key past its rotation limit, and who owns it.",
    points: ["Flags users over the age limit", "Set your own rotation thresholds"],
    visual: <KeyAgeWindow />,
  },
  {
    title: "Threat findings",
    body: "All threat findings from every region in one list.",
    points: ["Grouped by severity and region", "Links to the steps that fix each one"],
    visual: <ThreatWindow />,
  },
  {
    title: "Storage access",
    body: "Know which storage buckets are public, private or at risk.",
    points: ["Public, private and maybe-private", "One click to the bucket to fix it"],
    visual: <StorageWindow />,
  },
  {
    title: "Access review",
    body: "Check access policies against best practice and spot external sharing.",
    points: ["Cross-account access found", "Policies scored against best practice"],
    visual: <ReviewWindow />,
  },
];

export function SecurityCapabilities() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          title={
            <>
              How Tevico <strong>helps.</strong>
            </>
          }
          subtitle="Each capability turns a blind spot into a clear list you can act on."
        />
        <div className="mt-14 space-y-16 sm:space-y-20">
          {CAPS.map((c, i) => (
            <div key={c.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={i % 2 ? "md:order-2" : ""}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">Capability {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{c.title}</h3>
                <p className="mt-3 text-base text-foreground/80">{c.body}</p>
                <ul className="mt-5 space-y-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm font-medium">
                      <CircleCheck className="size-5 shrink-0 text-primary" strokeWidth={1.8} aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div aria-hidden className={i % 2 ? "md:order-1" : ""}>
                {c.visual}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
