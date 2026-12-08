import type { CSSProperties } from "react";
import { Check, Download, X } from "lucide-react";
import { AppWindow } from "@/components/solutions/SolutionSections";

/*
 * "See it in the product" windows for the solution pages. Looping motion in the site's usual style: the score
 * ring fills, history bars grow, severity bars fill and pass / fail chips pop in, one after another.
 * Tevico teal for what is fine, Comprinno blue for what needs attention.
 */

const HISTORY = [52, 58, 61, 66, 70, 74, 79, 82];
const SEVERITY = [
  { label: "Critical", n: 4, tone: "bg-secondary" },
  { label: "High", n: 11, tone: "bg-[#0088F8]" },
  { label: "Medium", n: 18, tone: "bg-primary" },
  { label: "Low", n: 9, tone: "bg-primary-50" },
];

/** Security Assessment: the score with its history, findings by severity, and the export. */
export function AssessmentWindow() {
  const score = 82;
  return (
    <AppWindow title="Tevico · Security assessment · all accounts">
      <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
        {/* score ring */}
        <div className="flex items-center gap-5">
          <div className="relative size-32 shrink-0">
            <svg viewBox="0 0 36 36" className="size-full -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--primary-20)" strokeWidth="3.2" />
              <circle
                cx="18"
                cy="18"
                r="15.9"
                fill="none"
                stroke="url(#tv-score)"
                strokeWidth="3.2"
                strokeLinecap="round"
                pathLength={100}
                className="tv-ring-loop"
                style={{ "--off": 100 - score } as CSSProperties}
              />
              <defs>
                <linearGradient id="tv-score" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4CCBBF" />
                  <stop offset="1" stopColor="#0088F8" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-secondary">{score}</span>
              <span className="text-[10px] font-semibold text-foreground/60">of 100</span>
            </span>
          </div>
          <div className="sm:hidden">
            <p className="text-sm font-bold">Security score</p>
            <p className="text-xs text-foreground/70">Up 30 points in 8 weeks</p>
          </div>
        </div>

        {/* score history */}
        <div>
          <div className="flex items-baseline justify-between">
            <p className="hidden text-sm font-bold sm:block">Security score · last 8 weeks</p>
            <span className="text-[11px] font-bold text-secondary">+30 pts</span>
          </div>
          <div className="mt-3 flex h-24 items-end gap-2">
            {HISTORY.map((v, i) => (
              <span
                key={i}
                className={`tv-bar-up flex-1 ${i === HISTORY.length - 1 ? "bg-[linear-gradient(180deg,#0088F8,#4CCBBF)]" : "bg-primary/45"}`}
                style={{ height: `${v}%`, animationDelay: `${i * 0.06}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 border-t border-primary-20 pt-5 sm:grid-cols-[1fr_auto] sm:items-end">
        {/* findings by severity */}
        <ul className="space-y-2.5">
          {SEVERITY.map((s, i) => (
            <li key={s.label} className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-xs font-semibold">{s.label}</span>
              <span className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-primary-20">
                <span className={`tv-sv-fill absolute inset-y-0 left-0 rounded-full ${s.tone}`} style={{ width: `${(s.n / 18) * 100}%`, animationDelay: `${i * 0.2}s` }} />
              </span>
              <span className="w-6 shrink-0 text-right text-xs font-bold text-secondary">{s.n}</span>
            </li>
          ))}
        </ul>
        {/* export */}
        <span className="tv-sv-tick inline-flex items-center gap-2 self-end bg-primary px-3.5 py-2 text-xs font-bold text-[#00141C]" style={{ animationDelay: "1.2s" }}>
          <Download className="size-3.5" strokeWidth={2.4} /> Export full report
        </span>
      </div>
    </AppWindow>
  );
}

const FRAMEWORKS = ["CIS", "SOC 2", "ISO 27001", "HIPAA", "GDPR"];
const CONTROLS = [
  { id: "1.4", name: "No access keys on the root account", evidence: 1, pass: true },
  { id: "1.10", name: "MFA on for every console user", evidence: 38, pass: false },
  { id: "2.1.1", name: "Storage encrypted at rest", evidence: 64, pass: true },
  { id: "3.1", name: "Audit logging on in every region", evidence: 17, pass: true },
  { id: "4.3", name: "Default security group restricts all traffic", evidence: 9, pass: false },
];

/** Compliances: pass and fail by control, with the evidence (resources) behind each. */
export function ComplianceWindow() {
  return (
    <AppWindow title="Tevico · Compliance · CIS AWS Foundations">
      <div className="flex flex-wrap gap-1.5">
        {FRAMEWORKS.map((f, i) => (
          <span
            key={f}
            className={`px-2.5 py-1 text-[11px] font-bold ${i === 0 ? "bg-secondary text-white" : "bg-primary-20 text-secondary"}`}
          >
            {f}
          </span>
        ))}
        <span className="ml-auto self-center text-[11px] font-bold text-secondary">3 of 5 passing</span>
      </div>
      <ul className="mt-4 divide-y divide-primary-20 border-y border-primary-20">
        {CONTROLS.map((c, i) => (
          <li key={c.id} className="flex items-center gap-3 py-2.5">
            <span className="w-10 shrink-0 text-[11px] font-bold text-foreground/55">{c.id}</span>
            <span className="min-w-0 flex-1 truncate text-xs font-semibold">{c.name}</span>
            <span className="hidden w-24 shrink-0 text-right text-[11px] font-medium text-foreground/65 sm:block">
              {c.evidence} {c.evidence === 1 ? "resource" : "resources"}
            </span>
            <span
              className={`tv-sv-tick inline-flex w-16 shrink-0 items-center justify-center gap-1 py-1 text-[10px] font-bold ${
                c.pass ? "bg-primary text-[#00141C]" : "bg-[#0088F8] text-white"
              }`}
              style={{ animationDelay: `${0.2 + i * 0.3}s` }}
            >
              {c.pass ? <Check className="size-3" strokeWidth={3} /> : <X className="size-3" strokeWidth={3} />}
              {c.pass ? "Pass" : "Fail"}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] font-semibold text-secondary">Open a failed control to see the resources and the fix →</p>
    </AppWindow>
  );
}
