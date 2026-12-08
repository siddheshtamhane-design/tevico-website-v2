"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  BarChart3,
  Bell,
  BookOpen,
  Boxes,
  Check,
  ChevronDown,
  CircleQuestionMark,
  Cloud,
  DollarSign,
  Eye,
  House,
  Lock,
  Search,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/*
 * Full-width, high-fidelity recreations of the Tevico web app for the How it works page. Each one is laid out at
 * a real page size (960 × 600, browser bar included) and scaled to fit its column, so proportions and text match
 * an actual page. Each loops its own short story (typing, stacks creating, charts drawing, rows arriving…).
 * Decorative: wrap in aria-hidden.
 */

const W = 960;
const H = 600;

/** Lays a 960×600 page out at real size, then scales it down to the column's width. */
function ScaledPage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${s})`, opacity: s ? 1 : 0 }}>
        {children}
      </div>
    </div>
  );
}

/** Browser window: traffic lights and the page address. */
function Browser({ url, children }: { url: string; children: ReactNode }) {
  return (
    <ScaledPage>
      <div className="flex h-full flex-col overflow-hidden border border-[#CFE3E0] bg-white text-left text-[13px] leading-snug text-[#1E2D33] shadow-[0_24px_60px_-30px_rgb(15_128_118/0.45)]">
        <div className="flex h-10 shrink-0 items-center gap-3 border-b border-[#E2EEEC] bg-[#F4F8F8] px-4">
          <span className="flex gap-1.5">
            <span className="size-3 rounded-full bg-[#F5A3A3]" />
            <span className="size-3 rounded-full bg-[#F6D58E]" />
            <span className="size-3 rounded-full bg-[#9EDDB0]" />
          </span>
          <span className="mx-auto flex w-[420px] items-center gap-2 rounded-md bg-white px-3 py-1 text-[12px] text-[#5B6B70] ring-1 ring-[#E2EEEC]">
            <Lock className="size-3" /> {url}
          </span>
          <span className="w-12" />
        </div>
        <div className="min-h-0 flex-1">{children}</div>
      </div>
    </ScaledPage>
  );
}

const Logo = ({ className = "h-5" }: { className?: string }) => (
  <Image src="/images/brand/tevico-logo.png" alt="" width={2048} height={577} className={`w-auto ${className}`} />
);

type NavId = "home" | "monitoring" | "inventory" | "security" | "cost" | "workflows" | "library";
const NAV: { id: NavId; label: string; Icon: LucideIcon }[] = [
  { id: "home", label: "Home", Icon: House },
  { id: "monitoring", label: "Monitoring", Icon: BarChart3 },
  { id: "inventory", label: "Inventory", Icon: Boxes },
  { id: "security", label: "Security", Icon: ShieldCheck },
  { id: "cost", label: "Cost", Icon: DollarSign },
  { id: "workflows", label: "Workflows", Icon: Workflow },
  { id: "library", label: "Library", Icon: BookOpen },
];

/** The signed-in app: top bar (logo, account, search, help, alerts, profile) and, optionally, the sidebar. */
function App({ nav, children }: { nav?: NavId; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-12 shrink-0 items-center gap-4 border-b border-[#E2EEEC] px-5">
        <Logo />
        <span className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-semibold ring-1 ring-[#E2EEEC]">
          Acme Cloud · 6 accounts <ChevronDown className="size-3.5" />
        </span>
        <span className="ml-auto flex w-56 items-center gap-2 rounded-md bg-[#F4F8F8] px-3 py-1.5 text-[12px] text-[#7A8A8E]">
          <Search className="size-3.5" /> Search resources…
        </span>
        <CircleQuestionMark className="size-4.5 text-[#5B6B70]" />
        <span className="relative">
          <Bell className="size-4.5 text-[#5B6B70]" />
          <span className="tv-live absolute -right-0.5 -top-0.5 size-2 rounded-full bg-[#0088F8]" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-[11px] font-bold text-white">MR</span>
      </div>
      <div className="flex min-h-0 flex-1">
        {nav && (
          <div className="w-44 shrink-0 border-r border-[#E2EEEC] bg-[#FAFCFC] p-3">
            {NAV.map(({ id, label, Icon }) => (
              <span
                key={id}
                className={`mb-0.5 flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[12.5px] font-medium ${
                  id === nav ? "bg-primary-20 font-semibold text-secondary" : "text-[#4A5A5E]"
                }`}
              >
                <Icon className="size-4" strokeWidth={1.7} /> {label}
              </span>
            ))}
          </div>
        )}
        <div className="min-w-0 flex-1 overflow-hidden bg-[#FBFDFD] p-6">{children}</div>
      </div>
    </div>
  );
}

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/* ---------------------------------------------------------------- 1 · Sign up */
export function SignUpPage() {
  return (
    <Browser url="app.tevi.co/sign-up">
      <div className="grid h-full grid-cols-[380px_1fr]">
        {/* brand panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#0F8076,#4CCBBF_70%,#7FB8F0)] p-9 text-white">
          <span className="w-fit rounded-md bg-white px-3 py-2">
            <Logo className="h-5" />
          </span>
          <div>
            <p className="text-[26px] font-bold leading-tight">Your Ops.<br />Our outcome.</p>
            <ul className="mt-5 space-y-2.5 text-[13.5px] font-medium">
              {["Read-only access to start", "Connect in about 5 minutes", "Free plan, no card needed"].map((t, i) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="tv-sv-tick flex size-5 items-center justify-center rounded-full bg-white/25" style={delay(0.2 + i * 0.25)}>
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[11px] text-white/80">A product of Comprinno</p>
        </div>
        {/* form */}
        <div className="relative flex items-center justify-center">
          <div className="w-[360px]">
            <p className="text-[24px] font-bold">Create your account</p>
            <p className="mt-1 text-[13px] text-[#5B6B70]">Start free. Upgrade when you are ready.</p>
            <label className="mt-6 block text-[12px] font-semibold">Work email</label>
            <div className="mt-1.5 flex h-10 items-center rounded-md px-3 ring-1 ring-secondary">
              <span className="tv-type">maya@acme.io</span>
              <span className="tv-caret ml-px h-4 w-px bg-secondary" />
            </div>
            <label className="mt-4 block text-[12px] font-semibold">Password</label>
            <div className="mt-1.5 flex h-10 items-center justify-between rounded-md px-3 tracking-[0.2em] ring-1 ring-[#D5E4E2]">
              ••••••••••
              <Eye className="size-4 text-[#7A8A8E]" />
            </div>
            <span className="tv-press mt-5 flex h-10 items-center justify-center rounded-md bg-primary text-[13px] font-bold text-[#00141C]">
              Create account
            </span>
            <div className="my-4 flex items-center gap-3 text-[11px] text-[#7A8A8E]">
              <span className="h-px flex-1 bg-[#E2EEEC]" /> or <span className="h-px flex-1 bg-[#E2EEEC]" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-[12px] font-semibold">
              <span className="flex h-10 items-center justify-center gap-2 rounded-md ring-1 ring-[#D5E4E2]">
                <span className="font-bold text-[#0088F8]">G</span> Google
              </span>
              <span className="flex h-10 items-center justify-center gap-2 rounded-md ring-1 ring-[#D5E4E2]">
                <Cloud className="size-4 text-secondary" /> AWS Marketplace
              </span>
            </div>
          </div>
          {/* success toast */}
          <span className="tv-toast absolute right-6 top-6 flex items-center gap-2 rounded-md bg-secondary px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-lg">
            <Check className="size-4" strokeWidth={3} /> Account created
          </span>
        </div>
      </div>
    </Browser>
  );
}

/* ---------------------------------------------------------------- 2 · Connect and onboard */
const ONBOARD = ["IAM role TevicoReadOnly created", "Read-only access verified", "Billing data linked", "214 metrics selected for you"];
export function OnboardPage() {
  return (
    <Browser url="app.tevi.co/onboarding/connect-aws">
      <App>
        {/* stepper */}
        <div className="mx-auto flex w-[600px] items-center text-[12px] font-semibold">
          {["Connect AWS", "Choose focus", "Ready"].map((t, i) => (
            <span key={t} className="flex flex-1 items-center gap-2 last:flex-none">
              <span className={`flex size-6 items-center justify-center rounded-full text-[11px] ${i === 0 ? "bg-primary text-[#00141C]" : "bg-[#E6F2F1] text-[#5B6B70]"}`}>{i + 1}</span>
              <span className={i === 0 ? "text-secondary" : "text-[#7A8A8E]"}>{t}</span>
              {i < 2 && <span className="mx-3 h-px flex-1 bg-[#D5E4E2]" />}
            </span>
          ))}
        </div>
        <div className="mx-auto mt-6 grid w-[820px] grid-cols-[1fr_300px] gap-5">
          <div className="rounded-lg bg-white p-6 ring-1 ring-[#E2EEEC]">
            <p className="text-[18px] font-bold">Connect your AWS account</p>
            <p className="mt-1 text-[12.5px] text-[#5B6B70]">Tevico creates a read-only role with a CloudFormation stack. Nothing else changes.</p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-[12px]">
              <div>
                <p className="font-semibold">AWS account ID</p>
                <p className="mt-1.5 rounded-md px-3 py-2 font-mono ring-1 ring-[#D5E4E2]">4821-7730-1956</p>
              </div>
              <div>
                <p className="font-semibold">Role</p>
                <p className="mt-1.5 rounded-md bg-[#F4F8F8] px-3 py-2 font-mono ring-1 ring-[#E2EEEC]">TevicoReadOnly</p>
              </div>
            </div>
            <div className="mt-5 rounded-md bg-[#F4F8F8] p-4">
              <div className="flex justify-between text-[12px] font-semibold">
                <span>Creating stack tevico-connect</span>
                <span className="text-secondary">us-east-1</span>
              </div>
              <span className="mt-2.5 block h-2 overflow-hidden rounded-full bg-[#DCEDEB]">
                <span className="tv-sv-fill block h-full w-full rounded-full bg-[linear-gradient(90deg,#4CCBBF,#0088F8)]" />
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-[12.5px]">
              {ONBOARD.map((t, i) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="tv-sv-tick flex size-5 items-center justify-center rounded-full bg-primary text-[#00141C]" style={delay(0.6 + i * 0.5)}>
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-white p-5 ring-1 ring-[#E2EEEC]">
            <p className="text-[14px] font-bold">Your focus</p>
            <p className="mt-1 text-[12px] text-[#5B6B70]">We tune checks and alerts to these.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Cost", "Security", "Reliability", "Compliance", "Inventory"].map((t, i) => (
                <span key={t} className={`tv-sv-tick rounded-full px-3 py-1.5 text-[12px] font-semibold ${i === 4 ? "bg-[#F4F8F8] text-[#5B6B70] ring-1 ring-[#E2EEEC]" : "bg-primary-20 text-secondary ring-1 ring-primary-50"}`} style={delay(1 + i * 0.3)}>
                  {t}
                </span>
              ))}
            </div>
            <span className="tv-press mt-6 flex h-10 items-center justify-center rounded-md bg-primary text-[13px] font-bold text-[#00141C]">Continue</span>
          </div>
        </div>
      </App>
    </Browser>
  );
}

/* ---------------------------------------------------------------- 3 · Monitoring starts */
const EVENTS = [
  { t: "09:41", tag: "Cost", tone: "bg-primary-20 text-secondary", text: "Spend spike on EC2 in us-east-1 · +18% vs. last week" },
  { t: "09:42", tag: "Security", tone: "bg-[#E1F0FF] text-[#0068C0]", text: "S3 bucket shared-assets made public · owner alerted" },
  { t: "09:44", tag: "Auto-fix", tone: "bg-primary text-[#00141C]", text: "Unused EBS volume vol-0a3f deleted · $142/mo saved" },
  { t: "09:47", tag: "Health", tone: "bg-primary-20 text-secondary", text: "RDS prod-db CPU back to normal · 41%" },
];
export function MonitoringPage() {
  return (
    <Browser url="app.tevi.co/monitoring">
      <App nav="monitoring">
        <div className="flex items-center justify-between">
          <p className="text-[20px] font-bold">Monitoring</p>
          <span className="flex items-center gap-2 rounded-full bg-primary-20 px-3 py-1 text-[12px] font-semibold text-secondary">
            <span className="tv-live size-2 rounded-full bg-primary" /> Live · 24×7
          </span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {[
            ["Checks today", "12,480"],
            ["Open findings", "37"],
            ["Anomalies", "2"],
            ["Uptime", "99.98%"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-white p-3.5 ring-1 ring-[#E2EEEC]">
              <p className="text-[11.5px] text-[#5B6B70]">{k}</p>
              <p className="mt-1 text-[20px] font-bold text-secondary">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[1fr_330px] gap-4">
          <div className="rounded-lg bg-white p-4 ring-1 ring-[#E2EEEC]">
            <div className="flex justify-between text-[12.5px] font-semibold">
              <span>Requests · all accounts</span>
              <span className="text-[#7A8A8E]">Last 24 h</span>
            </div>
            <svg viewBox="0 0 400 170" className="mt-3 h-[200px] w-full" preserveAspectRatio="none">
              {[40, 80, 120].map((y) => (
                <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#EEF5F4" />
              ))}
              <path d="M0 120 C40 110 60 90 90 96 S140 70 170 78 S220 40 250 60 S300 90 330 64 S380 50 400 44 V170 H0Z" fill="rgb(76 203 191 / 0.14)" />
              <path className="tv-draw-loop" pathLength={1} d="M0 120 C40 110 60 90 90 96 S140 70 170 78 S220 40 250 60 S300 90 330 64 S380 50 400 44" fill="none" stroke="#0F8076" strokeWidth="2" />
              <path className="tv-draw-loop" pathLength={1} d="M0 140 C50 136 80 128 120 132 S190 120 230 126 S300 112 340 118 S380 108 400 110" fill="none" stroke="#0088F8" strokeWidth="1.5" strokeDasharray="4 4" style={delay(0.4)} />
            </svg>
          </div>
          <div className="rounded-lg bg-white p-4 ring-1 ring-[#E2EEEC]">
            <p className="text-[12.5px] font-semibold">Events</p>
            <ul className="mt-2 space-y-2">
              {EVENTS.map((e, i) => (
                <li key={e.t} className="tv-row-in rounded-md bg-[#FAFCFC] p-2.5 ring-1 ring-[#EEF5F4]" style={delay(i * 0.55)}>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-mono text-[#7A8A8E]">{e.t}</span>
                    <span className={`rounded px-1.5 py-0.5 text-[10.5px] font-bold ${e.tone}`}>{e.tag}</span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-snug">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </App>
    </Browser>
  );
}

/* ---------------------------------------------------------------- 4 · One dashboard for every asset */
const SPEND = [
  ["EC2", 92],
  ["RDS", 64],
  ["S3", 41],
  ["EKS", 55],
  ["Lambda", 22],
  ["CloudFront", 30],
] as const;
const RESOURCES = [
  { n: "i-0a3f…prod-api", t: "EC2", r: "us-east-1", c: "$412", s: "Healthy" },
  { n: "vol-0b81…", t: "EBS", r: "eu-west-1", c: "$96", s: "Idle" },
  { n: "prod-db-01", t: "RDS", r: "us-east-1", c: "$1,240", s: "Healthy" },
  { n: "nat-gw-old", t: "VPC", r: "ap-south-1", c: "$64", s: "Idle" },
  { n: "shared-assets", t: "S3", r: "eu-west-1", c: "$18", s: "Public" },
];
export function InventoryPage() {
  return (
    <Browser url="app.tevi.co/inventory">
      <App nav="inventory">
        <div className="flex items-center gap-2.5">
          <p className="mr-auto text-[20px] font-bold">Inventory</p>
          {["All accounts (6)", "All regions (9)", "Last 30 days"].map((f) => (
            <span key={f} className="flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-[12px] font-medium ring-1 ring-[#E2EEEC]">
              {f} <ChevronDown className="size-3.5" />
            </span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {[
            ["Resources", "1,284", ""],
            ["Monthly spend", "$48.2k", ""],
            ["Idle resources", "63", "text-[#0068C0]"],
            ["Potential savings", "$6.9k", ""],
          ].map(([k, v, c]) => (
            <div key={k} className="rounded-lg bg-white p-3.5 ring-1 ring-[#E2EEEC]">
              <p className="text-[11.5px] text-[#5B6B70]">{k}</p>
              <p className={`mt-1 text-[20px] font-bold ${c || "text-secondary"}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[260px_1fr] gap-4">
          <div className="rounded-lg bg-white p-4 ring-1 ring-[#E2EEEC]">
            <p className="text-[12.5px] font-semibold">Spend by service</p>
            <div className="mt-4 flex h-[170px] items-end gap-2.5">
              {SPEND.map(([k, v], i) => (
                <div key={k} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className={`tv-bar-up w-full ${i === 0 ? "bg-[linear-gradient(180deg,#0088F8,#4CCBBF)]" : "bg-primary/55"}`} style={{ height: `${v}%`, ...delay(i * 0.08) }} />
                  <span className="text-[10px] text-[#5B6B70]">{k}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-white ring-1 ring-[#E2EEEC]">
            <div className="grid grid-cols-[1.5fr_0.7fr_1fr_0.7fr_0.8fr] gap-2 border-b border-[#EEF5F4] px-4 py-2.5 text-[11px] font-semibold text-[#7A8A8E]">
              <span>Resource</span>
              <span>Type</span>
              <span>Region</span>
              <span>Cost / mo</span>
              <span>Status</span>
            </div>
            {RESOURCES.map((r, i) => (
              <div key={r.n} className="grid grid-cols-[1.5fr_0.7fr_1fr_0.7fr_0.8fr] items-center gap-2 border-b border-[#F2F7F6] px-4 py-2.5 text-[12px] last:border-0">
                <span className="truncate font-mono text-[11.5px]">{r.n}</span>
                <span>{r.t}</span>
                <span className="text-[#5B6B70]">{r.r}</span>
                <span className="font-semibold">{r.c}</span>
                <span
                  className={`tv-sv-tick w-fit rounded px-2 py-0.5 text-[10.5px] font-bold ${
                    r.s === "Healthy" ? "bg-primary-20 text-secondary" : r.s === "Idle" ? "bg-[#E1F0FF] text-[#0068C0]" : "bg-[#0088F8] text-white"
                  }`}
                  style={delay(0.3 + i * 0.25)}
                >
                  {r.s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </App>
    </Browser>
  );
}

/* ---------------------------------------------------------------- 5 · Plan · Do · Check · Act */
const PDCA = [
  { k: "Plan", d: "Find access keys older than 90 days", r: "4 keys found" },
  { k: "Do", d: "Rotate keys and notify owners", r: "4 rotated" },
  { k: "Check", d: "Verify new keys are in use", r: "All in use" },
  { k: "Act", d: "Lower the limit to 60 days", r: "Policy updated" },
];
const NODE = [
  [150, 40],
  [260, 150],
  [150, 260],
  [40, 150],
];
export function WorkflowPage() {
  return (
    <Browser url="app.tevi.co/workflows/rotate-access-keys">
      <App nav="workflows">
        <div className="flex items-center gap-3">
          <p className="mr-auto text-[20px] font-bold">Rotate old access keys</p>
          <span className="rounded-md bg-white px-3 py-1.5 text-[12px] font-medium ring-1 ring-[#E2EEEC]">Every Monday · 09:00</span>
          <span className="rounded-md bg-primary px-3 py-1.5 text-[12px] font-bold text-[#00141C]">Edit workflow</span>
        </div>
        <div className="mt-5 grid grid-cols-[300px_1fr] gap-5">
          <div className="rounded-lg bg-white p-2 ring-1 ring-[#E2EEEC]">
            <svg viewBox="0 0 300 300" className="h-[300px] w-full">
              <circle cx="150" cy="150" r="110" fill="none" stroke="#E2EEEC" strokeWidth="2" />
              <circle cx="150" cy="150" r="110" fill="none" stroke="#4CCBBF" strokeWidth="2" strokeDasharray="6 8" className="tv-sv-spin" style={{ transformOrigin: "150px 150px", animationDuration: "24s" }} />
              <circle r="7" fill="#0088F8">
                <animateMotion dur="4.8s" repeatCount="indefinite" path="M150 40 A110 110 0 1 1 149.9 40" />
              </circle>
              {PDCA.map((p, i) => (
                <g key={p.k} className="tv-pdca" style={delay(i * 1.2)}>
                  <circle cx={NODE[i][0]} cy={NODE[i][1]} r="30" fill="#fff" stroke="#4CCBBF" strokeWidth="2" />
                  <text x={NODE[i][0]} y={NODE[i][1] + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#024C66">
                    {p.k}
                  </text>
                </g>
              ))}
              <text x="150" y="146" textAnchor="middle" fontSize="12" fill="#5B6B70">
                Run 14
              </text>
              <text x="150" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F8076">
                On schedule
              </text>
            </svg>
          </div>
          <div className="rounded-lg bg-white ring-1 ring-[#E2EEEC]">
            {PDCA.map((p, i) => (
              <div key={p.k} className="flex items-center gap-4 border-b border-[#F2F7F6] px-5 py-4 last:border-0">
                <span className="w-14 text-[12px] font-bold uppercase tracking-wider text-secondary">{p.k}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold">{p.d}</p>
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[#E6F2F1]">
                    <span className="tv-pdca-fill block h-full w-full rounded-full bg-primary" style={delay(i * 1.2)} />
                  </span>
                </div>
                <span className="tv-pdca-done flex items-center gap-1.5 text-[12px] font-semibold text-secondary" style={delay(i * 1.2)}>
                  <Check className="size-4" strokeWidth={3} /> {p.r}
                </span>
              </div>
            ))}
          </div>
        </div>
      </App>
    </Browser>
  );
}
