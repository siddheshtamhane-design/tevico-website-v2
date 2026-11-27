"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/*
 * "One platform to manage your cloud" — Cost · Security · Incidents, ported from the lo-fi wireframe.
 * - Tabs switch on their own once the block is seen; clicking a tab rests on it for 10 s, then it carries on.
 * - Hovering (on a real pointer) pauses the rotation.
 * - Every part of the showing panel pops in; the Cost tab's capability cards take turns lifting.
 */

type TabId = "cost" | "security" | "incidents";
const ORDER: TabId[] = ["cost", "security", "incidents"];
const AUTO_MS = 5000; // time on each tab (slowed down from the wireframe's 2400)
const REST_MS = 10000; // after a click
const CC_MS = 760; // Cost tab: next capability card lifts

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const anim = (name: string, dur: number, delay: number): CSSProperties => ({
  animation: `${name} ${dur}s ${EASE} ${delay}s both`,
});
const pop = (d: number) => anim("tvPop", 0.55, d);
const growX = (d: number, dur = 0.9): CSSProperties => ({ ...anim("tvGrowX", dur, d), transformOrigin: "left center" });
const growY = (d: number, dur = 0.6): CSSProperties => ({ ...anim("tvGrowY", dur, d), transformOrigin: "bottom" });

const SHIELD = "M12 3 19 6v5.5c0 4.2-2.9 7.6-7 9.5-4.1-1.9-7-5.3-7-9.5V6z";

/* ---------- tab icons: same as the Platform / Process / People cards — white and still at rest; when the
   tab is highlighted the icon turns deep teal, pops once (tv-ico-pop) and plays one short motion of its own ---------- */
function TabIcon({ id, on }: { id: TabId; on: boolean }) {
  const svg = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const bar = (delayIn: number): CSSProperties => ({
    transformBox: "fill-box",
    transformOrigin: "bottom",
    animation: on ? `tvGrowY 0.7s ${EASE} ${delayIn}s both` : "none",
  });
  if (id === "cost")
    return (
      <svg {...svg}>
        <line x1="4" y1="20" x2="20" y2="20" />
        <rect className="tv-anim" x="6" y="12" width="3" height="8" rx="0.5" style={bar(0.35)} />
        <rect className="tv-anim" x="10.5" y="7" width="3" height="13" rx="0.5" style={bar(0.55)} />
        <rect className="tv-anim" x="15" y="14" width="3" height="6" rx="0.5" style={bar(0.75)} />
      </svg>
    );
  if (id === "security")
    return (
      <svg {...svg}>
        <path d={SHIELD} />
        <polyline
          className="tv-anim"
          pathLength={1}
          points="9 12.2 11.2 14.4 15.4 10"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: 0,
            animation: on ? `tvDraw 0.8s ${EASE} 0.45s both` : "none",
          }}
        />
      </svg>
    );
  return (
    <svg {...svg}>
      <path
        className="tv-anim"
        d="M3 12h4l3-7 4 14 3-7h4"
        style={{
          transformBox: "fill-box",
          animation: on ? `tvDrop 0.6s ${EASE} 0.35s both` : "none",
        }}
      />
    </svg>
  );
}

const TABS: { id: TabId; eyebrow: string; label: string }[] = [
  { id: "cost", eyebrow: "01 · Cost", label: "Overspend spotted and stopped" },
  { id: "security", eyebrow: "02 · Security", label: "Threats caught and closed" },
  { id: "incidents", eyebrow: "03 · Incidents", label: "Incidents triaged and resolved" },
];

/* ---------- shared bits ---------- */
function Window({ title, right, label, children }: { title: string; right: ReactNode; label: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="tv-anim relative min-w-0 max-w-[780px] flex-[1.4_1_640px] overflow-hidden border border-border bg-white text-xs leading-snug text-foreground"
      style={{ ...pop(0), zoom: 0.75 }}
    >
      <div className="flex h-[30px] items-center gap-1.5 border-b border-border bg-info-20 px-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`size-2 rounded-full ${["bg-danger", "bg-warning", "bg-success"][i]}`} />
        ))}
        <span className="ml-2 text-[#555555]">{title}</span>
        <span className="ml-auto text-[#6B6B6B]">{right}</span>
      </div>
      {children}
    </div>
  );
}

function Stat({ label, value, note, d, last }: { label: string; value: string; note: string; d: number; last?: boolean }) {
  return (
    <div className={`tv-anim flex flex-col gap-0.5 px-4 py-3 ${last ? "" : "border-r border-border"}`} style={pop(d)}>
      <span className="text-[11px] text-[#555555]">{label}</span>
      <span className="text-lg font-bold tracking-[-0.02em]">{value}</span>
      <span className="text-[11px] text-[#555555]">{note}</span>
    </div>
  );
}

function Strip({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex h-[30px] items-center justify-between gap-3 border-y border-border bg-info-20 px-4">
      <span className="font-bold">{left}</span>
      <span className="text-[#555555]">{right}</span>
    </div>
  );
}

function Row({ label, width, value, bar, num, color, h }: { label: string; width: number; value: string; bar: CSSProperties; num: CSSProperties; color: string; h: number }) {
  return (
    <>
      <span>{label}</span>
      <span className={`tv-anim block min-w-1.5 ${color}`} style={{ width: `${width}%`, height: h, ...bar }} />
      <span className="tv-anim text-right font-semibold" style={num}>
        {value}
      </span>
    </>
  );
}

function Side({ kicker, children, box, cta }: { kicker: string; children: ReactNode; box: { tag: string; text: string; link: string }; cta: string }) {
  return (
    <div className="flex min-w-0 max-w-[420px] flex-[1_1_340px] flex-col gap-5">
      <div className="flex min-w-0 flex-col gap-2">
        <span className="tv-anim text-sm text-[#555555]" style={pop(0.15)}>
          {kicker}
        </span>
        {children}
      </div>
      <div className="flex min-w-0 flex-col gap-2.5">
        <div className="tv-anim flex flex-col gap-1.5 border border-[#E2E2E2] px-3.5 py-3 text-sm" style={pop(0.8)}>
          <span className="text-xs uppercase tracking-[0.06em] text-[#555555]">{box.tag}</span>
          <span>{box.text}</span>
          <Link href="#" className="inline-flex min-h-11 items-center font-semibold text-foreground underline underline-offset-2 hover:text-secondary">
            {box.link} →
          </Link>
        </div>
        <Link
          href="#"
          className="tv-anim inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-foreground underline underline-offset-2 hover:text-secondary"
          style={pop(0.95)}
        >
          {cta} →
        </Link>
      </div>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1 pl-5 text-[15px] text-foreground">
      {items.map((t, i) => (
        <li key={t} className="tv-anim" style={pop(0.28 + i * 0.12)}>
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Cost ---------- */
const DAILY = [44, 47, 42, 50, 48, 45, 52, 49, 51, 86, 54, 50, 47, 45]; // Nov 10 spike
const SPEND = [
  { s: "Compute", w: 100, p: "46%" },
  { s: "Storage", w: 46, p: "21%" },
  { s: "Database", w: 39, p: "18%" },
  { s: "Network", w: 20, p: "9%" },
];
const CC: { text: string; icon: ReactNode }[] = [
  {
    text: "Cost by account, service and usage type",
    icon: (
      <>
        <path d="M3.5 20.5h17" strokeOpacity={0.45} />
        <rect className="tv-cc-bar" x="5" y="10" width="3.2" height="10" rx="1" fill="currentColor" stroke="none" />
        <rect className="tv-cc-bar tv-cc-b2" x="10.4" y="5" width="3.2" height="15" rx="1" fill="currentColor" stroke="none" />
        <rect className="tv-cc-bar tv-cc-b3" x="15.8" y="13" width="3.2" height="7" rx="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    text: "Daily cost trends and top spend by region",
    icon: (
      <>
        <path d="M3.5 20.5h17" strokeOpacity={0.45} />
        <path className="tv-cc-line" pathLength={1} strokeDasharray="1" d="M4 16l4.5-4.5 3.5 2.5 6-6" />
        <circle className="tv-cc-dot" cx="18.5" cy="7.5" r="2" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    text: "Savings on over-provisioned compute",
    icon: (
      <>
        <path d="M5 20.5h14" strokeOpacity={0.45} />
        <g className="tv-cc-down">
          <path d="M12 4v11" />
          <path d="M8 11.5l4 4 4-4" />
        </g>
      </>
    ),
  },
];

function CostPanel({ cc }: { cc: number }) {
  return (
    <>
      <Window
        title="Tevico — Cost"
        right="This month ▾"
        label="Product UI: cost dashboard with month-to-date spend, forecast and savings found, daily cost for 14 days with a compute spike on November 10, and top spend by service"
      >
        <div className="grid grid-cols-3 border-b border-border">
          <Stat label="Month to date" value="$[X]" note="Nov 1 – 14" d={0.1} />
          <Stat label="Forecast" value="$[X]" note="↑ 12% vs last month" d={0.25} />
          <Stat label="Savings found" value="$[X]/mo" note="4 recommendations" d={2.3} last />
        </div>
        <div className="flex flex-wrap">
          <div className="flex min-w-0 flex-[1.3_1_280px] flex-col gap-2.5 border-r border-border p-4">
            <div className="flex justify-between gap-3">
              <span className="font-bold">Daily cost · last 14 days</span>
              <span className="tv-anim flex items-center gap-1.5 text-[#555555]" style={pop(1.95)}>
                <span className="size-2 bg-danger" />
                Nov 10 · compute +38%
              </span>
            </div>
            <div className="flex h-[120px] items-end gap-1.5 border-b border-border">
              {DAILY.map((h, i) => (
                <span
                  key={i}
                  className={`tv-anim min-w-0 flex-1 ${h > 80 ? "bg-danger" : "bg-primary-50"}`}
                  style={{ height: `${h}%`, ...growY(0.4 + i * 0.09, h > 80 ? 0.9 : 0.6) }}
                />
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-[#6B6B6B]">
              <span>Nov 1</span>
              <span>Nov 14</span>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-3 p-4">
            <span className="font-bold">Top spend by service</span>
            <div className="grid grid-cols-[64px_minmax(0,1fr)_32px] items-center gap-x-2.5 gap-y-3">
              {SPEND.map((r, i) => (
                <Row key={r.s} label={r.s} width={r.w} value={r.p} bar={growX(1.5 + i * 0.15, 0.8)} num={anim("tvPop", 0.5, 2 + i * 0.15)} color="bg-primary" h={8} />
              ))}
            </div>
          </div>
        </div>
      </Window>
      <Side
        kicker="Cloud Financial Management"
        box={{ tag: "Recommendation", text: "Stop 3 idle instances — save $[X]/mo", link: "Review" }}
        cta="Know more"
      >
        <div className="mt-1.5 flex flex-col gap-2.5">
          {CC.map((c, i) => (
            <div key={c.text} className="tv-anim" style={pop(0.28 + i * 0.12)}>
              <div className={`tv-cc relative flex items-center gap-3 overflow-hidden bg-white px-3.5 py-3 ${cc === i ? "tv-cc-on" : ""}`}>
                <span aria-hidden className="flex size-9 flex-[0_0_36px] items-center justify-center bg-primary text-secondary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    {c.icon}
                  </svg>
                </span>
                <span className="text-[15px] leading-snug">{c.text}</span>
              </div>
            </div>
          ))}
        </div>
      </Side>
    </>
  );
}

/* ---------- Security ---------- */
const SEVERITY = [
  { s: "Critical", w: 5, n: "2", c: "bg-danger" },
  { s: "High", w: 17, n: "7", c: "bg-warning" },
  { s: "Medium", w: 44, n: "18", c: "bg-primary" },
  { s: "Low", w: 100, n: "41", c: "bg-primary-50" },
];
const SEV_TAG: Record<string, string> = {
  Critical: "bg-danger text-white",
  High: "bg-warning text-white",
  Medium: "bg-primary-20 text-secondary",
};
const FINDINGS = [
  { sev: "Critical", text: "Admin account without MFA", acct: "prod-core", solid: true },
  { sev: "High", text: "Access key unused for 90+ days", acct: "data-eng", solid: true },
  { sev: "Medium", text: "Disk encryption off on 3 volumes", acct: "staging", solid: false },
];

function SecurityPanel() {
  return (
    <>
      <Window
        title="Tevico — Security"
        right="All accounts ▾ · last run 10:40"
        label="Product UI: security dashboard with a score of 82 out of 100, 68 open findings by severity, and the top findings with a Fix action"
      >
        {/* a scan sweeps across once as the panel opens */}
        <span
          aria-hidden
          className="tv-anim pointer-events-none absolute inset-x-0 bottom-0 top-[30px] z-10 bg-[linear-gradient(90deg,transparent,rgb(76_203_191/0.08)_40%,rgb(76_203_191/0.2)_50%,rgb(76_203_191/0.08)_60%,transparent)] opacity-0"
          style={{ animation: "tvScan 1.8s ease-in-out 0.1s both" }}
        />
        <div className="flex flex-wrap">
          <div className="flex flex-[0_0_180px] flex-col items-center gap-0.5 border-r border-border p-4">
            <svg width="104" height="104" viewBox="0 0 104 104" aria-hidden>
              <circle cx="52" cy="52" r="44" fill="none" stroke="var(--primary-20)" strokeWidth="8" />
              <circle
                className="tv-anim"
                cx="52"
                cy="52"
                r="44"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="226.7 276.5"
                transform="rotate(-90 52 52)"
                style={anim("tvRing82", 1.8, 0.3)}
              />
              <text x="52" y="54" textAnchor="middle" fontSize="28" fontWeight="700" fill="var(--foreground)">
                82
              </text>
              <text x="52" y="70" textAnchor="middle" fontSize="11" fill="#555555">
                / 100
              </text>
            </svg>
            <span className="tv-anim mt-1.5 font-bold" style={pop(1.6)}>
              Security score
            </span>
            <span className="tv-anim text-[#555555]" style={pop(1.75)}>
              ↑ 9 this week
            </span>
          </div>
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3 p-4">
            <div className="flex justify-between gap-3">
              <span className="font-bold">Open findings by severity</span>
              <span className="text-[#555555]">68 total</span>
            </div>
            <div className="grid grid-cols-[60px_minmax(0,1fr)_24px] items-center gap-2.5">
              {SEVERITY.map((r, i) => (
                <Row key={r.s} label={r.s} width={r.w} value={r.n} bar={growX(0.5 + i * 0.15)} num={anim("tvPop", 0.5, 1.05 + i * 0.15)} color={r.c} h={10} />
              ))}
            </div>
            <div className="tv-anim flex flex-wrap gap-x-3.5 gap-y-1 text-[11px] text-[#555555]" style={anim("tvFade", 0.6, 1.4)}>
              <span>Standard ✓</span>
              <span>Advanced ✓</span>
              <span>250+ checks</span>
            </div>
          </div>
        </div>
        <Strip left="Top findings" right="Sorted by severity" />
        {FINDINGS.map((f, i) => (
          <div
            key={f.text}
            className={`tv-anim grid min-h-10 grid-cols-[60px_minmax(0,1fr)_auto_44px] items-center gap-3 px-4 ${i < 2 ? "border-b border-border" : ""}`}
            style={pop(1.7 + i * 0.2)}
          >
            <span
              className={`tv-anim justify-self-start text-[10px] font-semibold ${SEV_TAG[f.sev]} px-[7px] py-0.5`}
              style={i === 0 ? { animation: "tvPulse 1.2s ease-out 2.4s 2" } : undefined}
            >
              {f.sev}
            </span>
            <span className="truncate font-semibold">{f.text}</span>
            <span className="whitespace-nowrap font-mono text-[11px] text-[#555555]">{f.acct}</span>
            <span className="flex h-6 items-center justify-self-end bg-primary px-2.5 text-[11px] font-semibold text-white">Fix</span>
          </div>
        ))}
      </Window>
      <Side kicker="Cloud Security · Security Assessment · Compliance" box={{ tag: "Findings", text: "[N] critical — 2 have a ready workflow", link: "Remediate" }} cta="Know more">
        <Bullets
          items={[
            "Standard and advanced security assessments across all accounts",
            "250+ checks behind one security score",
            "CIS benchmark and compliance reports",
            "24×7 anomaly monitoring",
          ]}
        />
      </Side>
    </>
  );
}

/* ---------- Incidents ---------- */
const SOURCES = [
  { s: "Compute", w: 100, n: "14" },
  { s: "Database", w: 64, n: "9" },
  { s: "Network", w: 50, n: "7" },
  { s: "Storage", w: 43, n: "6" },
  { s: "Access", w: 36, n: "5" },
];
const STAGES = [
  ["44", "Detected"],
  ["44", "Triaged"],
  ["27", "Auto-fixed"],
  ["14", "Escalated"],
  ["41", "Resolved"],
  ["3", "Open"],
];
const STAGE_TONE: Record<string, string> = { "Auto-fixed": "bg-success-20", Resolved: "bg-success-20", Open: "bg-warning-20" };
const TIMELINE_TAG: Record<string, string> = { SEV1: "bg-danger text-white", FIX: "bg-success text-white", RCA: "bg-secondary text-white" };
const TIMELINE = [
  ["SEV1", "API latency spike · prod-core · auto-scaled", "10:32"],
  ["FIX", "Disk 92% full · db-primary · volume expanded", "09:58"],
  ["RCA", "Root cause filed · Nov 10 outage · payments", "09:41"],
];

function IncidentsPanel() {
  return (
    <>
      <Window
        title="Tevico — Incidents"
        right={
          <span className="grid justify-items-end">
            <span className="tv-anim [grid-area:1/1]" style={{ animation: "tvGone 2s ease both" }}>
              Watching 24×7…
            </span>
            <span className="tv-anim [grid-area:1/1]" style={anim("tvFade", 0.6, 1.9)}>
              3 open · 41 resolved this month
            </span>
          </span>
        }
        label="Product UI: incident dashboard with 3 open incidents, an 18-minute mean time to resolve and 27 resolved automatically, incidents by source and by stage, and a live timeline"
      >
        <div className="grid grid-cols-3 border-b border-border">
          <Stat label="Open incidents" value="3" note="1 critical · 2 minor" d={0.1} />
          <Stat label="Mean time to resolve" value="18 min" note="↓ 42% this quarter" d={0.25} />
          <Stat label="Auto-resolved" value="27" note="this month, no ticket needed" d={0.4} last />
        </div>
        <div className="flex flex-wrap">
          <div className="flex min-w-0 flex-[1.2_1_260px] flex-col gap-3 border-r border-border p-4">
            <div className="flex justify-between gap-3">
              <span className="font-bold">By source</span>
              <span className="text-[#555555]">Last 30 days</span>
            </div>
            <div className="grid grid-cols-[96px_minmax(0,1fr)_40px] items-center gap-2.5">
              {SOURCES.map((r, i) => (
                <Row key={r.s} label={r.s} width={r.w} value={r.n} bar={growX(0.5 + i * 0.15)} num={anim("tvPop", 0.5, 0.9 + i * 0.15)} color="bg-secondary" h={8} />
              ))}
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-3 p-4">
            <span className="font-bold">By stage · last 30 days</span>
            <div className="grid grid-cols-3 gap-2">
              {STAGES.map(([n, l], i) => (
                <div key={l} className={`tv-anim flex flex-col gap-px px-2.5 py-2 ${STAGE_TONE[l] ?? "bg-info-20"}`} style={pop(0.6 + i * 0.2)}>
                  <span className="text-base font-bold tracking-[-0.02em]">{n}</span>
                  <span className="text-[11px] text-[#555555]">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Strip left="Live timeline" right="Last 24 h" />
        {TIMELINE.map(([tag, text, time], i) => (
          <div
            key={tag}
            className={`tv-anim grid min-h-10 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 ${i < 2 ? "border-b border-border" : ""}`}
            style={anim("tvDrop", 0.6, 1.9 + i * 0.25)}
          >
            <span className={`justify-self-start whitespace-nowrap px-1.5 py-px font-mono text-[10px] font-semibold ${TIMELINE_TAG[tag]}`}>{tag}</span>
            <span className="truncate">{text}</span>
            <span className="whitespace-nowrap font-mono text-[11px] text-[#6B6B6B]">{time}</span>
          </div>
        ))}
      </Window>
      <Side kicker="Incident Management" box={{ tag: "Open", text: "1 critical incident is being worked on now", link: "Review" }} cta="Know more">
        <Bullets
          items={[
            "Incidents detected, triaged and routed in minutes",
            "Common failures fixed on their own",
            "Root-cause analysis after every major incident",
            "Alerts in Slack and Jira, with a full timeline",
          ]}
        />
      </Side>
    </>
  );
}

/* ---------- section ---------- */
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

export function PlatformTabs() {
  const [tab, setTab] = useState<TabId>("cost");
  const [seen, setSeen] = useState(false);
  const [cc, setCc] = useState(0);
  const [hover, setHover] = useState(false);
  const [rested, setRested] = useState(false); // a click rests on the picked tab for 10 s before carrying on
  const blockRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  // reveal once, when the block scrolls into view
  useEffect(() => {
    const el = blockRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // auto-switch: Cost → Security → Incidents → … (waits out the 10 s rest after a click; pauses on hover)
  useEffect(() => {
    if (!seen || hover || prefersReducedMotion()) return;
    const wait = rested ? REST_MS : AUTO_MS;
    const t = setTimeout(() => {
      setRested(false);
      setTab((cur) => {
        const next = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
        if (next === "cost") setCc(0);
        return next;
      });
    }, wait);
    return () => clearTimeout(t);
  }, [seen, hover, tab, rested]);

  // Cost tab: the capability cards take turns lifting
  useEffect(() => {
    if (!seen || tab !== "cost" || prefersReducedMotion()) return;
    const t = setInterval(() => setCc((c) => (c + 1) % 3), CC_MS);
    return () => clearInterval(t);
  }, [seen, tab]);

  // on phones the tabs scroll sideways: keep the active one in view (only the strip scrolls, never the page)
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || strip.scrollWidth <= strip.clientWidth + 2) return;
    const btn = strip.children[ORDER.indexOf(tab)] as HTMLElement | undefined;
    if (btn) strip.scrollBy({ left: btn.getBoundingClientRect().left - strip.getBoundingClientRect().left - 4, behavior: "smooth" });
  }, [tab]);

  const pick = (id: TabId) => {
    setTab(id);
    if (id === "cost") setCc(0);
    setRested(true);
  };

  return (
    <section id="platform" className="py-16 sm:py-24">
      <Container className="lg:max-w-[1280px] lg:px-10">
        <SectionHeading
          title={
            <>
              One <strong>platform</strong> to manage your cloud.
            </>
          }
          subtitle="Cost, security and incidents in one view. Spot an issue and fix it without switching tools."
        />

        <div
          ref={blockRef}
          className={`tv-wyg mt-10 flex flex-col gap-4 ${seen ? "is-seen" : ""}`}
          onMouseEnter={() => canHover() && setHover(true)}
          onMouseLeave={() => canHover() && setHover(false)}
        >
          <div
            ref={stripRef}
            role="tablist"
            aria-label="Capabilities"
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
          >
            {TABS.map((t, i) => {
              const on = t.id === tab;
              return (
                // the wrapper carries the entrance pop, so the button's own hover lift isn't overridden by it
                <div key={t.id} className="tv-anim flex flex-[0_0_250px] snap-start md:flex-auto" style={anim("tvPop", 0.6, 0.1 + i * 0.15)}>
                  <button
                    id={`tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`panel-${t.id}`}
                    onClick={() => pick(t.id)}
                    // tv-pillar: same hover as the Platform / Process / People cards — lift + teal shockwave + teal icon pop.
                    // The selected tab (auto-switched or clicked) gets the very same look via is-active.
                    className={`tv-pillar grid min-h-[76px] w-full cursor-pointer grid-cols-[36px_minmax(0,1fr)] items-center gap-x-3.5 border-[1.5px] px-[18px] py-3.5 text-left transition-colors duration-300 ${
                      on ? "is-active border-border bg-white" : "border-border bg-transparent"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="tv-ico tv-ico-solid flex size-9 items-center justify-center bg-primary text-white"
                    >
                      <span className={`inline-flex ${on ? "tv-ico-pop" : ""}`}>
                        <TabIcon key={String(on)} id={t.id} on={on} />
                      </span>
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-xs uppercase tracking-[0.08em] text-[#555555]">{t.eyebrow}</span>
                      <span className="text-[17px] font-bold leading-snug">{t.label}</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* all three panels share one grid cell; the incoming one pops in, the outgoing one shrinks away */}
          <div className="grid w-full border border-[#E2E2E2] bg-white p-3 md:p-8">
            {ORDER.map((id) => {
              const on = id === tab;
              return (
                <div
                  key={id}
                  id={`panel-${id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${id}`}
                  aria-hidden={!on}
                  className={`${on ? "wg-on" : "wg-off"} flex min-w-0 flex-row-reverse flex-wrap items-center justify-center gap-x-12 gap-y-7 [grid-area:1/1]`}
                  style={{
                    opacity: on ? 1 : 0,
                    visibility: on ? "visible" : "hidden",
                    transform: on ? "scale(1)" : "scale(0.92)",
                    transition: on
                      ? "opacity 0.22s ease-out 0.08s, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.08s, visibility 0s 0s"
                      : "opacity 0.12s ease-in, transform 0.12s ease-in, visibility 0s 0.12s",
                  }}
                >
                  {id === "cost" ? <CostPanel cc={cc} /> : id === "security" ? <SecurityPanel /> : <IncidentsPanel />}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
