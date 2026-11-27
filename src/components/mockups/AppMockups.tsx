import Image from "next/image";
import type { ReactNode } from "react";
import {
  Bell,
  BookOpen,
  Bookmark,
  ChartNoAxesColumn,
  Check,
  ChevronDown,
  ChevronRight,
  CircleQuestionMark,
  Cloud,
  Eye,
  House,
  Layers,
  Puzzle,
  Shield,
  Share2,
  SlidersHorizontal,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";

/*
 * Small, decorative recreations of the Tevico app (Sign in, Welcome, Workspace overview, Library),
 * redrawn in Tevico tokens so they sit naturally on the marketing site. Wrap them in aria-hidden.
 */

type NavId = "home" | "dashboard" | "wa" | "cluster" | "library";
const NAV: { id: NavId; label: string; Icon: LucideIcon }[] = [
  { id: "home", label: "Home", Icon: House },
  { id: "dashboard", label: "Dashboard", Icon: ChartNoAxesColumn },
  { id: "wa", label: "Well-Architected", Icon: Layers },
  { id: "cluster", label: "Cluster", Icon: Share2 },
  { id: "library", label: "Library", Icon: BookOpen },
];

/** App chrome: top bar (logo, account switcher, help/alerts/profile) and an icon-rail sidebar. */
function AppWindow({ account, nav, children }: { account?: string; nav?: NavId; children: ReactNode }) {
  return (
    <div className="tv-card overflow-hidden text-left text-[11px] leading-snug">
      <div className="flex h-9 items-center justify-between gap-2 border-b border-border bg-surface px-3">
        <Image src="/images/brand/tevico-logo.png" alt="" width={2048} height={577} className="h-3.5 w-auto" />
        <div className="flex items-center gap-2 text-muted">
          {account && (
            <span className="flex items-center gap-1 bg-background px-2 py-1 text-[10px] font-medium text-foreground ring-1 ring-border">
              {account}
              <ChevronDown className="size-3" />
            </span>
          )}
          <CircleQuestionMark className="size-3.5" />
          <Bell className="size-3.5" />
          <User className="size-3.5" />
        </div>
      </div>
      <div className="flex">
        {nav && (
          <div className="flex w-9 shrink-0 flex-col items-center gap-1 border-r border-border bg-surface py-2">
            {NAV.map(({ id, label, Icon }) => (
              <span
                key={id}
                title={label}
                className={`flex size-6 items-center justify-center ${id === nav ? "bg-primary-20 text-secondary" : "text-muted"}`}
              >
                <Icon className="size-3.5" />
              </span>
            ))}
          </div>
        )}
        <div className="min-w-0 flex-1 p-3">{children}</div>
      </div>
    </div>
  );
}

const Btn = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`tv-m-pulse inline-flex items-center justify-center bg-primary px-2.5 py-1.5 text-[10px] font-semibold text-primary-foreground ${className}`}>
    {children}
  </span>
);

function Tile({ Icon, title, body, action }: { Icon: LucideIcon; title: string; body: string; action?: ReactNode }) {
  return (
    <div className="tv-m-row flex items-start gap-2.5 bg-background p-2.5 ring-1 ring-border">
      <Icon className="tv-m-bob mt-0.5 size-4 shrink-0 text-secondary" strokeWidth={1.6} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 line-clamp-2 text-[10px] text-muted">{body}</p>
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}

/** Sign in */
export function SignInMockup() {
  return (
    <AppWindow>
      <div className="mx-auto max-w-56 space-y-2 py-1">
        <p className="text-sm font-bold">Sign in</p>
        <div>
          <p className="mb-1 text-[10px] font-medium">Work email</p>
          <div className="px-2 py-1.5 text-[10px] text-muted ring-1 ring-border">Enter your work email</div>
        </div>
        <div>
          <p className="mb-1 text-[10px] font-medium">Password</p>
          <div className="flex items-center justify-between px-2 py-1.5 text-[10px] text-muted ring-1 ring-border">
            Enter your password <Eye className="size-3" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px]">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 ring-1 ring-subtle" /> Remember me
          </span>
          <span className="font-medium text-secondary">Forgot password?</span>
        </div>
        <Btn className="w-full py-2">Sign in</Btn>
        <span className="flex w-full items-center justify-center gap-1.5 py-1.5 text-[10px] font-medium ring-1 ring-border">
          <span className="font-bold text-secondary">G</span> Continue with Google
        </span>
      </div>
    </AppWindow>
  );
}

/** Home — first run: connect AWS, personalise */
export function WelcomeMockup() {
  return (
    <AppWindow account="Personal account" nav="home">
      <p className="text-[10px] text-muted">
        Workspace / <span className="font-medium text-foreground">Home</span>
      </p>
      <p className="mt-1.5 text-sm font-bold">Welcome to Tevico</p>
      <div className="mt-2.5 space-y-2">
        <Tile
          Icon={Cloud}
          title="Connect your AWS account"
          body="Link your AWS account to run assessments, apply best practices, and manage resources in one place."
          action={<Btn>Onboard AWS</Btn>}
        />
        <Tile
          Icon={SlidersHorizontal}
          title="Personalize your experience"
          body="Choose your focus areas so Tevico can tailor recommendations for you."
          action={
            <span className="flex items-center gap-2.5">
              <Btn>Continue</Btn>
              <span className="text-[10px] font-medium text-secondary">Skip for now</span>
            </span>
          }
        />
      </div>
    </AppWindow>
  );
}

/** Home — running: auto-pilot status, assessment, account switcher */
export function WorkspaceMockup() {
  return (
    <AppWindow account="Tevico Organization" nav="home">
      <p className="text-[10px] text-muted">Tevico Organization</p>
      <p className="mt-1 text-sm font-bold">Workspace overview</p>
      <p className="tv-m-shine relative mt-2 flex items-center gap-2 overflow-hidden bg-success-20 px-2.5 py-1.5 font-semibold">
        <span className="tv-live size-2 rounded-full bg-success" />
        AWS account on Auto-pilot
      </p>
      <div className="mt-2 space-y-2">
        <Tile
          Icon={Shield}
          title="Security assessment"
          body="Check your AWS environment for security risks, misconfigurations and improvement opportunities."
          action={<Btn>Explore now</Btn>}
        />
        <div className="bg-background p-2.5 ring-1 ring-border">
          <p className="font-semibold">Your accounts</p>
          <ul className="mt-1.5 divide-y divide-border">
            {[
              { name: "Personal account", Icon: User, on: false },
              { name: "Tevico Organization", Icon: Users, on: true },
            ].map(({ name, Icon, on }) => (
              <li key={name} className="flex items-center gap-2 py-1.5">
                <Icon className="size-3.5 text-muted" />
                <span className="flex-1">{name}</span>
                {on ? (
                  <span className="tv-m-pop flex size-3.5 items-center justify-center rounded-full bg-success text-white">
                    <Check className="size-2.5" strokeWidth={3.5} />
                  </span>
                ) : (
                  <span className="size-3.5 rounded-full ring-1 ring-subtle" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppWindow>
  );
}

/** Library — reusable actions and scanner plugins */
export function LibraryMockup() {
  return (
    <AppWindow account="Personal account" nav="library">
      <p className="text-sm font-bold">Library</p>
      <div className="mt-2.5 space-y-2">
        {[
          { Icon: Bookmark, title: "Actions Library", body: "Reusable actions to automate and optimize your AWS operations." },
          { Icon: Puzzle, title: "Scanner Plugins Library", body: "Plugins to scan your AWS environment for security, compliance and best practices." },
        ].map(({ Icon, title, body }) => (
          <div key={title} className="tv-m-row flex items-center gap-2.5 bg-background p-2.5 ring-1 ring-border">
            <Icon className="tv-m-bob size-4 shrink-0 text-secondary" strokeWidth={1.6} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{title}</p>
              <p className="mt-0.5 line-clamp-2 text-[10px] text-muted">{body}</p>
            </div>
            <ChevronRight className="tv-m-nudge size-3.5 shrink-0 text-muted" />
          </div>
        ))}
      </div>
    </AppWindow>
  );
}
