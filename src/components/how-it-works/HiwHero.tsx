"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ChartColumn, Plug, Radar, Zap, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

// The four things Tevico does, shown one at a time in the teal diamond (lo-fi: Connect + 4 dots).
export type Stage = { label: string; caption: string; Icon: LucideIcon };
const STAGES: Stage[] = [
  { label: "Connect", caption: "Read-only access, a few minutes.", Icon: Plug },
  { label: "Monitor", caption: "Every account watched, 24×7.", Icon: Radar },
  { label: "Report", caption: "Cost, security and usage in one view.", Icon: ChartColumn },
  { label: "Act", caption: "Fixes and workflows you approve.", Icon: Zap },
];
const STAGE_MS = 2800;
const FLIP_OUT_MS = 260; // diamond turns edge-on, the icon swaps, then it turns back

/*
 * Grid behind the diamond: 960×576 px of 32 px cells, centred on the diamond, so every signal path
 * sits exactly on a grid line. The centre (480, 288) is a grid crossing under the diamond.
 *
 * Signals come in pairs: one comet along a row, one along a column, timed so their heads reach the
 * row/column crossing at the same instant. There the crossing flashes (rings, a spark and the four
 * grid arms around it lighting up).
 */
const GRID_W = 960;
const GRID_H = 576;
const CELL = 32;
const SPEED = 700; // px per second
const COMET_LEN = 110; // px
const SPAWN_MS = 750;
const BURST_S = 0.8;

// trail + body + bright head on one COMET_LEN stretch, head at the front (as on the homepage hero comets)
const COMET = [
  { key: "t", dash: `${COMET_LEN} 2000`, width: 1.2, opacity: 0.35 },
  { key: "m", dash: `0 ${COMET_LEN / 2} ${COMET_LEN / 2} 2000`, width: 1.6, opacity: 0.75 },
  { key: "h", dash: `0 ${COMET_LEN} 0.01 2000`, width: 3.5, opacity: 1 },
];

type Meet = { id: number; x: number; y: number; hRev: boolean; vRev: boolean };

/** A crossing that is visible (inside the faded ellipse) and not hidden behind the diamond or its label. */
function pickCrossing(): { x: number; y: number } {
  for (;;) {
    const x = CELL * (3 + Math.floor(Math.random() * (GRID_W / CELL - 5)));
    const y = CELL * (2 + Math.floor(Math.random() * (GRID_H / CELL - 3)));
    const nx = (x - GRID_W / 2) / (GRID_W / 2);
    const ny = (y - GRID_H / 2) / (GRID_H / 2);
    // the diamond, its label and the app screen below it cover a column down the middle
    const underDiamond = Math.abs(x - GRID_W / 2) < 200 && y > GRID_H / 2 - 112;
    if (nx * nx + ny * ny < 0.5 && !underDiamond) return { x, y };
  }
}

/** One comet running the full length of a grid line; `delay` and `len` in seconds / px. */
function Comet({ d, len, delay }: { d: string; len: number; delay: number }) {
  const dur = (len + COMET_LEN) / SPEED;
  return COMET.map((c) => (
    <path
      key={c.key}
      d={d}
      strokeWidth={c.width}
      strokeOpacity={c.opacity}
      strokeDasharray={c.dash}
      strokeDashoffset={COMET_LEN}
      style={
        {
          "--o0": `${COMET_LEN}px`,
          "--o1": `${-len}px`,
          animation: `tvSigRun ${dur}s linear ${delay}s both`,
        } as CSSProperties
      }
    />
  ));
}

function SignalPair({ m }: { m: Meet }) {
  const dH = m.hRev ? GRID_W - m.x : m.x; // distance the row comet travels to the crossing
  const dV = m.vRev ? GRID_H - m.y : m.y;
  const meet = Math.max(dH, dV) / SPEED; // both heads arrive at this moment
  const burst = (name: string, dur: number, extra = 0): CSSProperties => ({
    animation: `${name} ${dur}s cubic-bezier(.2,.7,.3,1) ${meet + extra}s both`,
    transformBox: "fill-box",
    transformOrigin: "center",
  });
  const arm = CELL;
  return (
    <g>
      <Comet d={m.hRev ? `M${GRID_W} ${m.y}H0` : `M0 ${m.y}H${GRID_W}`} len={GRID_W} delay={meet - dH / SPEED} />
      <Comet d={m.vRev ? `M${m.x} ${GRID_H}V0` : `M${m.x} 0V${GRID_H}`} len={GRID_H} delay={meet - dV / SPEED} />
      {/* the crossing lights up */}
      <path
        d={`M${m.x - arm} ${m.y}H${m.x + arm}M${m.x} ${m.y - arm}V${m.y + arm}`}
        strokeWidth={1.5}
        style={{ animation: `tvSigCross ${BURST_S}s ease-out ${meet}s both` }}
      />
      <circle cx={m.x} cy={m.y} r={26} strokeWidth={1.5} style={burst("tvSigRing", BURST_S)} />
      <circle cx={m.x} cy={m.y} r={26} strokeWidth={1} style={burst("tvSigRing", BURST_S, 0.14)} />
      <g transform={`rotate(45 ${m.x} ${m.y})`}>
        <rect x={m.x - 4} y={m.y - 4} width={8} height={8} fill="var(--primary)" stroke="none" style={burst("tvSigFlash", 0.6)} />
      </g>
    </g>
  );
}

function GridSignals() {
  const [meets, setMeets] = useState<Meet[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lifetime = ((GRID_W + COMET_LEN) / SPEED + BURST_S + 0.4) * 1000; // longest a pair can run
    const spawn = () => {
      const id = nextId.current++;
      const { x, y } = pickCrossing();
      setMeets((ms) => [...ms, { id, x, y, hRev: Math.random() < 0.5, vRev: Math.random() < 0.5 }]);
      setTimeout(() => setMeets((ms) => ms.filter((m) => m.id !== id)), lifetime);
    };
    spawn();
    const t = setInterval(spawn, SPAWN_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[104px] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_35%,transparent_100%)]"
      style={{ width: GRID_W, height: GRID_H }}
    >
      {/* grid lines in Tevico teal */}
      <div className="absolute inset-0 bg-[linear-gradient(rgb(76_203_191/0.22)_1px,transparent_1px),linear-gradient(90deg,rgb(76_203_191/0.22)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <svg width={GRID_W} height={GRID_H} viewBox={`0 0 ${GRID_W} ${GRID_H}`} fill="none" className="absolute inset-0">
        <defs>
          {/* user-space bounds: straight lines have a zero-height/width box, which would clip a % region */}
          <filter id="tvSigGlow" filterUnits="userSpaceOnUse" x="0" y="0" width={GRID_W} height={GRID_H}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g stroke="var(--primary)" strokeLinecap="round" filter="url(#tvSigGlow)">
          {meets.map((m) => (
            <SignalPair key={m.id} m={m} />
          ))}
        </g>
      </svg>
    </div>
  );
}

function StageDiamond({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0); // the stage drawn on the diamond (lags `active` during a flip)
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const [paused, setPaused] = useState(false);

  const activeRef = useRef(0);
  const flipTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // flip: turn edge-on, swap the icon and label, turn back
  const go = useCallback((i: number) => {
    if (i === activeRef.current) return;
    activeRef.current = i;
    setActive(i);
    clearTimeout(flipTimer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(i);
      return;
    }
    setPhase("out");
    flipTimer.current = setTimeout(() => {
      setShown(i);
      setPhase("in");
    }, FLIP_OUT_MS);
  }, []);

  useEffect(() => () => clearTimeout(flipTimer.current), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go((activeRef.current + 1) % stages.length), STAGE_MS);
    return () => clearInterval(t);
  }, [paused, go, stages.length]);

  const { label, caption, Icon } = stages[shown];
  const flip = phase === "out" ? "tv-flip-out" : phase === "in" ? "tv-flip-in" : "";

  return (
    <div
      className="relative flex flex-col items-center py-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <GridSignals />
      {/* teal glow behind the diamond */}
      <div
        aria-hidden
        className="tv-glow pointer-events-none absolute left-1/2 top-[104px] size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(76_203_191/0.26),rgb(0_136_248/0.10)_65%,transparent)]"
      />

      <div className="tv-float relative size-40 [perspective:600px]">
        <div
          className={`relative flex size-full items-center justify-center ${flip}`}
          onAnimationEnd={() => phase === "in" && setPhase("idle")}
        >
          <div className="absolute inset-[14%] rotate-45 bg-primary shadow-[0_18px_40px_-12px_rgb(2_76_102/0.45)]" />
          <Icon className="relative size-11 text-primary-foreground" strokeWidth={1.75} aria-hidden />
        </div>
      </div>

      <div className="relative mt-4 text-center" aria-live="polite">
        <p key={label} className="animate-fade-up text-lg font-bold text-secondary">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-[#1E2D33]">{caption}</p>
      </div>

      <div className="relative mt-4 flex gap-5" role="tablist" aria-label="What Tevico does">
        {stages.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={s.label}
            onClick={() => go(i)}
            // the after: layer widens the touch area to about 34 px without changing the look
            className={`relative size-2.5 rotate-45 border transition-colors after:absolute after:-inset-3 after:content-[''] ${
              i === active ? "border-primary bg-primary" : "border-subtle bg-transparent hover:border-primary"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

type HeroProps = {
  crumb?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  stages?: Stage[];
};

/** Internal-page hero: breadcrumb, title, subtitle, actions on the left; the stage diamond on the right. */
export function HiwHero({
  crumb = "How it works",
  title = (
    <>
      Made to work hassle&#8209;free.{" "}
      <strong className="block font-bold text-secondary">Simple and easy.</strong>
    </>
  ),
  subtitle = "Connect your cloud accounts once. Tevico monitors, reports and helps you act, around the clock.",
  actions = (
    <Button href="#" className="px-6">
      Create free account <ArrowRight className="size-4" aria-hidden />
    </Button>
  ),
  stages = STAGES,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* soft glow rising from the bottom edge, as on the homepage hero */}
      <div
        aria-hidden
        className="tv-glow pointer-events-none absolute inset-x-0 bottom-0 h-[220px] bg-[radial-gradient(45%_100%_at_70%_100%,rgb(0_136_248/0.09),transparent_75%),radial-gradient(60%_100%_at_40%_100%,rgb(76_203_191/0.12),transparent_75%)]"
      />
      <Container className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-xs">
            <Link
              href="/"
              aria-label="Back to home"
              className="tv-ico-hover flex size-11 items-center justify-center rounded-full bg-background ring-1 ring-border transition hover:text-secondary hover:ring-primary-50 sm:size-8"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
            </Link>
            <ol className="flex items-center gap-1.5">
              <li aria-current="page" className="font-semibold">
                {crumb}
              </li>
            </ol>
          </nav>

          <h1 className="mt-6 text-balance text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-md text-base text-foreground/80 sm:text-lg">
            {subtitle}
          </p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>

        <StageDiamond stages={stages} />
      </Container>
    </section>
  );
}
