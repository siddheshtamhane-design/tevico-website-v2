"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Infinity as InfinityIcon, LayoutGrid, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Torch } from "@/components/ui/Torch";

/*
 * "___Ops Simplified" — ported from the lo-fi wireframe (Tevico Website — Lo-fi Wireframes.html).
 * Loop: step 0 = every kind of Ops lands at once (T bumps, glow swells, big grid shockwave),
 * then each Ops takes a turn (its glass hexagon darkens, the T pulses, a smaller ripple).
 * Hexagons are glass panes over a grid; only the Tevico "T" in the middle is solid.
 */

// Words that roll in the heading. Index = loop step (0 = CloudOps, all at once).
const WORDS = ["Cloud", "Dev", "Fin", "Sec", "Sys", "Data", "ML", "AI", "Reg"];

const ICON_PROPS = { fill: "none", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// Hexagon centres in the diagram's 900 × 440 coordinate space, and the glass pane under each (in %).
const HEXES: { label: string; motion: string; cx: number; cy: number; pane: [number, number]; icon: ReactNode }[] = [
  { label: "DevOps", motion: "loop", cx: 457.1, cy: 122.6, pane: [31.456, 19.352], icon: <path d="M7 9c-2.2 0-4 1.3-4 3s1.8 3 4 3c3.5 0 6.5-6 10-6 2.2 0 4 1.3 4 3s-1.8 3-4 3c-3.5 0-6.5-6-10-6z" /> },
  { label: "FinOps", motion: "flip", cx: 354.1, cy: 182, pane: [20.011, 32.852], icon: <><circle cx="12" cy="12" r="9" /><path d="M14.8 9.2c-.5-1-1.6-1.6-2.8-1.6-1.6 0-2.8.9-2.8 2.1 0 2.9 5.8 1.6 5.8 4.6 0 1.3-1.3 2.2-3 2.2-1.3 0-2.5-.6-3-1.7" /><path d="M12 6v1.6M12 16.4V18" /></> },
  { label: "SecOps", motion: "guard", cx: 457.1, cy: 241.4, pane: [31.456, 46.352], icon: <><path d="M12 3 5 6v5c0 4.5 3 8.3 7 9.5 4-1.2 7-5 7-9.5V6z" /><path d="m9 12 2.2 2.2L15.4 10" /></> },
  { label: "SysOps", motion: "rack", cx: 662.9, cy: 241.4, pane: [54.322, 46.352], icon: <><rect x="4" y="4" width="16" height="7" rx="1.5" /><rect x="4" y="13" width="16" height="7" rx="1.5" /><path d="M8 7.5h.01M8 16.5h.01" /></> },
  { label: "DataOps", motion: "stack", cx: 765.9, cy: 182, pane: [65.767, 32.852], icon: <><ellipse cx="12" cy="6" rx="7" ry="2.5" /><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></> },
  { label: "MLOps", motion: "spin", cx: 662.9, cy: 122.6, pane: [54.322, 19.352], icon: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /> },
  { label: "AIOps", motion: "chip", cx: 560, cy: 63.1, pane: [42.889, 5.83], icon: <><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></> },
  { label: "RegOps", motion: "weigh", cx: 560, cy: 300.9, pane: [42.889, 59.875], icon: <><path d="M12 4v16M8 20h8M5 7h14" /><path d="M5 7l-3 6a3 3 0 0 0 6 0z" /><path d="M19 7l-3 6a3 3 0 0 0 6 0z" /></> },
];

// Tevico "t" logomark, as drawn in the wireframe
const T_PATH =
  "M17.25 8H24.75V15.75H36.25V23.25H29A11.75 11.75 0 0 1 17.25 11.5ZM9 19.5H13A11.75 11.75 0 0 1 24.75 31.25V45.25H36.25V52.5H29.25A12 12 0 0 1 17.25 40.5V31A4.25 4.25 0 0 0 13 26.75H9Z";

const hexPath = (cx: number, cy: number) =>
  `M${cx - 64} ${cy}L${cx - 32} ${cy - 55.4}L${cx + 32} ${cy - 55.4}L${cx + 64} ${cy}L${cx + 32} ${cy + 55.4}L${cx - 32} ${cy + 55.4}Z`;

// Shockwave grid: lines 40 apart in a wide 1640 × 680 box centred on the T — it spreads out sideways.
// Children order: the SW_NV vertical lines first, then the SW_NH horizontal ones.
const SW_W = 1640, SW_H = 680, SW_CX = SW_W / 2, SW_CY = SW_H / 2, SW_S = 40, SW_MS = 1600;
const SW_NV = SW_W / SW_S + 1, SW_NH = SW_H / SW_S + 1;
const colX = (i: number) => i * SW_S;
const rowY = (j: number) => j * SW_S;
const gridLines = () => [
  ...Array.from({ length: SW_NV }, (_, i) => `M${colX(i)} 0L${colX(i)} ${SW_H}`),
  ...Array.from({ length: SW_NH }, (_, j) => `M0 ${rowY(j)}L${SW_W} ${rowY(j)}`),
];

const PILLARS = [
  {
    icon: LayoutGrid,
    anim: "tv-ico-grid", // tiles turn a quarter
    eyebrow: "01 · Platform",
    title: (
      <>
        An intelligent <strong>platform</strong>
      </>
    ),
    body: "A world-class product for cost, security, reliability and performance across every kind of Ops.",
    cta: "See the platform",
    href: "#platform", // Cost · Security · Incidents
  },
  {
    icon: InfinityIcon,
    anim: "tv-ico-loop", // the loop redraws itself
    eyebrow: "02 · Process",
    title: (
      <>
        A matured <strong>process</strong>
      </>
    ),
    body: "Proven methods for running cloud, brought into your team on day one.",
    cta: "See how it runs",
    href: "#how-it-works", // the 3-step process
  },
  {
    icon: Users,
    anim: "tv-ico-people", // the people hop
    eyebrow: "03 · People",
    title: (
      <>
        <strong>Expert</strong> support
      </>
    ),
    body: "Forward operations engineers fill the gaps, so nothing goes without an owner.",
    cta: "Meet the experts",
    href: "#experts", // Outcomes: the AWS-certified team behind Tevico
  },
];

export function OpsSimplified() {
  const [step, setStep] = useState(0); // 0 = all Ops at once, 1..8 = one Ops at a time
  const [go, setGo] = useState(false); // loop running (in view, motion allowed)
  const [mark, setMark] = useState(true); // teal sweep through the rolling word
  const sectionRef = useRef<HTMLElement>(null); // the loop runs while this section is on screen
  const gridRef = useRef<SVGGElement>(null);
  const waves = useRef<{ t0: number; amp: number }[]>([]);
  const raf = useRef(0);

  // Grid shockwave: lines bunch at the wave front and spread behind it (same maths as the wireframe)
  const ripple = (amp: number) => {
    waves.current.push({ t0: Date.now() + 300, amp });
    if (raf.current) return;
    const off = (x: number, y: number, now: number) => {
      const dx = x - SW_CX, dy = y - SW_CY, r = Math.sqrt(dx * dx + dy * dy) || 0.001;
      let u = 0;
      for (const w of waves.current) {
        const p = (now - w.t0) / SW_MS;
        if (p < 0 || p > 1) continue;
        const R = 70 + 300 * (1 - Math.pow(1 - p, 3)), a = 20 * w.amp * (1 - p), z = (r - R) / 30;
        u -= 2.33 * a * z * Math.exp(-z * z);
      }
      return [x + (dx / r) * u, y + (dy / r) * u];
    };
    const frame = () => {
      const now = Date.now();
      waves.current = waves.current.filter((w) => now - w.t0 < SW_MS);
      const ps = gridRef.current?.children;
      if (ps) {
        for (let i = 0; i < SW_NV; i++) {
          let d = "";
          for (let k = 0; k <= SW_H / 10; k++) {
            const q = off(colX(i), k * 10, now);
            d += `${k ? "L" : "M"}${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
          }
          ps[i]?.setAttribute("d", d);
        }
        for (let j = 0; j < SW_NH; j++) {
          let d = "";
          for (let k = 0; k <= SW_W / 10; k++) {
            const q = off(k * 10, rowY(j), now);
            d += `${k ? "L" : "M"}${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
          }
          ps[SW_NV + j]?.setAttribute("d", d);
        }
      }
      raf.current = waves.current.length ? requestAnimationFrame(frame) : 0;
    };
    raf.current = requestAnimationFrame(frame);
  };

  // Run the loop only while the diagram is on screen
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setGo(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!go) return;
    let t: ReturnType<typeof setTimeout>;
    let markT: ReturnType<typeof setTimeout>;
    const run = (i: number) => {
      setStep(i);
      setMark(false);
      markT = setTimeout(() => setMark(true), 380);
      ripple(i === 0 ? 1 : 0.35);
      t = setTimeout(() => run((i + 1) % (HEXES.length + 1)), i === 0 ? 2600 : 1300);
    };
    run(0);
    return () => {
      clearTimeout(t);
      clearTimeout(markT);
    };
  }, [go]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const all = step === 0;
  const focus = all ? -1 : step - 1;
  const variant = step % 2 ? "b" : "a";
  const hubClass = go ? (all ? "tv-hb" : `tv-hb-${variant}`) : "";
  const word = WORDS[step];

  return (
    <section ref={sectionRef} className="relative isolate overflow-x-clip border-y border-border bg-surface py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          {/* eyebrow, same style as SectionHeading's ("How it works") */}
          <p className="mb-3 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            <span aria-hidden className="h-px w-8 bg-secondary/50" />
            Your
            <span aria-hidden className="h-px w-8 bg-secondary/50" />
          </p>
          <h2 className="text-3xl tracking-tight sm:text-4xl lg:text-5xl">
            <span className="sr-only">
              CloudOps, DevOps, FinOps, SecOps, SysOps, DataOps, MLOps, AIOps and RegOps simplified
            </span>
            <span aria-hidden className="inline-flex items-baseline justify-center whitespace-nowrap">
              {/* only the rolling part (Cloud, Dev, Fin…) changes colour; "Ops" stays put */}
              {/* Fixed-width slot, as wide as the widest word: every word is stacked invisibly in the same
                  grid cell to size it, and the showing word sits right-aligned — so "Ops Simplified" never moves. */}
              <span className="inline-grid justify-items-end overflow-hidden pb-[0.08em] pl-[0.1em] align-bottom font-bold text-secondary">
                {WORDS.map((w) => (
                    <span key={`size-${w}`} aria-hidden className="invisible [grid-area:1/1]">
                      {w}
                    </span>
                  ))}
                {/* after the word lands, Tevico teal flows through it from left to right (soft edge) */}
                <span
                  key={word}
                  // pb: the teal gradient only paints inside the box, so it needs room for descenders (g, y, p)
                  className={`relative isolate bg-clip-text pb-[0.16em] text-transparent [grid-area:1/1] ${go ? "tv-roll-in" : ""}`}
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, var(--primary) 0%, var(--primary) 33%, var(--secondary) 50%, var(--secondary) 100%)",
                    backgroundSize: "300% 100%",
                    backgroundPosition: mark ? "0% 0" : "100% 0",
                    WebkitBackgroundClip: "text",
                    transition: mark ? "background-position 900ms cubic-bezier(0.4, 0, 0.2, 1)" : "none",
                  }}
                >
                  {word}
                </span>
              </span>
              <span className="font-bold text-secondary">Ops</span>&nbsp;Simplified
            </span>
          </h2>
          <p className="mt-4 text-base text-foreground/80 sm:text-lg">
            Every kind of Ops runs through one owner. The platform does the work, a proven process keeps it
            steady, and certified experts cover the rest.
          </p>
        </div>

        {/* Diagram (tablet & desktop) */}
        <div className="relative isolate mt-10 hidden px-2 py-3 md:block">
          {/* shockwave grid — revealed by a teal light shining from behind the T:
              lines are brightest at the centre and fall off into the dark, as if lit */}
          {/* soft teal light glowing from behind the honeycomb, lighting up the grid around it */}
          <div
            aria-hidden
            className="tv-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[115%] w-[150%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_closest-side,rgb(76_203_191/0.2),rgb(76_203_191/0.08)_55%,transparent_100%)] blur-2xl"
          />
          <svg
            aria-hidden
            viewBox={`0 0 ${SW_W} ${SW_H}`}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-[1640/680] w-[192%] -translate-x-1/2 -translate-y-1/2 overflow-visible [mask-image:radial-gradient(ellipse_closest-side,#000_0%,rgb(0_0_0/0.85)_45%,transparent_100%)]"
          >
            <defs>
              {/* the light is stretched sideways to follow the wide grid */}
              <radialGradient
                id="tvGridLight"
                cx={SW_CX}
                cy={SW_CY}
                r={SW_CY}
                gradientUnits="userSpaceOnUse"
                gradientTransform={`translate(${SW_CX} ${SW_CY}) scale(2.4 1) translate(${-SW_CX} ${-SW_CY})`}
              >
                <stop offset="0" stopColor="#4CCBBF" stopOpacity="0.9" />
                <stop offset="0.35" stopColor="#4CCBBF" stopOpacity="0.55" />
                <stop offset="0.7" stopColor="#4CCBBF" stopOpacity="0.18" />
                <stop offset="1" stopColor="#4CCBBF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g ref={gridRef} fill="none" stroke="url(#tvGridLight)" strokeWidth={1}>
              {gridLines().map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
          </svg>
          {/* glass panes under the hexagons: clear glass that turns matte Tevico teal while its Ops is in focus */}
          <div aria-hidden className="pointer-events-none absolute inset-x-2 top-3 aspect-[900/440]">
            {HEXES.map((h, i) => (
              <div
                key={h.label}
                className="absolute"
                style={{ left: `${h.pane[0]}%`, top: `${h.pane[1]}%`, width: "14.222%", height: "25.205%" }}
              >
                <div className="absolute inset-0 translate-y-[8%] blur-[10px]">
                  <div
                    className="hex-clip absolute inset-[4%] bg-black transition-opacity duration-500"
                    style={{ opacity: i === focus ? 0.22 : 0.06 }}
                  />
                </div>
                {/* transparent glass: the grid stays visible through it */}
                <div className="hex-clip absolute inset-0 bg-[linear-gradient(155deg,rgb(255_255_255/0.42)_0%,rgb(255_255_255/0.12)_48%,rgb(255_255_255/0.04)_100%)] backdrop-blur-[2px]" />
                <div className={`hex-clip tv-matte absolute inset-0 ${i === focus ? "is-on" : ""}`} />
              </div>
            ))}
          </div>

          <svg
            viewBox="110 -18 900 440"
            className="relative z-10 block h-auto w-full overflow-visible"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            role="img"
            aria-label="Tevico by Comprinno runs your CloudOps: DevOps, FinOps, SecOps, SysOps, DataOps, MLOps, AIOps and RegOps, each handled and marked done"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            <defs>
              <linearGradient id="tvHubTile" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#4CCBBF" />
                <stop offset="0.55" stopColor="#19AB9D" />
                <stop offset="1" stopColor="#024C66" />
              </linearGradient>
              <filter id="tvHubShadow" x="-40%" y="-40%" width="180%" height="200%">
                <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#024C66" floodOpacity="0.28" />
              </filter>
            </defs>

            {HEXES.map((h, i) => {
              const on = i === focus;
              const lit = all || on;
              const ink = on ? "#FFFFFF" : "var(--foreground)"; // white label + icon on the matte teal
              return (
                <g key={h.label}>
                  <path
                    d={hexPath(h.cx, h.cy)}
                    fill={on ? "none" : "rgb(255 255 255 / 0.03)"}
                    stroke={on ? "#19AB9D" : lit ? "var(--secondary)" : "rgb(120 120 120 / 0.45)"}
                    strokeWidth={1.5}
                    style={{ transition: "fill 0.3s ease, stroke 0.3s ease" }}
                  />
                  {/* glassy top-left highlight — hidden while the pane is matte (no shine) */}
                  <path
                    d={`M${h.cx - 60} ${h.cy}L${h.cx - 30} ${h.cy - 51.9}L${h.cx + 30} ${h.cy - 51.9}`}
                    stroke="#FFFFFF"
                    strokeOpacity={on ? 0 : 0.85}
                    strokeWidth={1.5}
                    style={{ transition: "stroke-opacity 0.3s ease" }}
                  />
                  {/* the Ops icon plays its own micro animation when its hexagon lights up
                      (one at a time; or all together in a quick ripple when every Ops lands at once) */}
                  <g transform={`translate(${h.cx - 12} ${h.cy - 25})`}>
                    <g
                      key={lit ? `go-${step}` : "idle"}
                      className={lit && go ? `tv-hx-ico tv-hx-${h.motion}` : ""}
                      stroke={ink}
                      {...ICON_PROPS}
                      style={{ transition: "stroke 0.3s ease", animationDelay: all ? `${0.15 + i * 0.08}s` : "0.15s" }}
                    >
                      {h.icon}
                    </g>
                  </g>
                  <text
                    x={h.cx}
                    y={h.cy + 21}
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="600"
                    fill={ink}
                    style={{ transition: "fill 0.3s ease" }}
                  >
                    {h.label}
                  </text>
                </g>
              );
            })}

            {/* Tevico — the one solid tile */}
            <g key={`${hubClass}-${step}`} className={hubClass} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
              <path d={hexPath(560, 182)} fill="url(#tvHubTile)" filter="url(#tvHubShadow)" />
              <path d={T_PATH} fill="#FFFFFF" transform="translate(560 182) scale(1.2) translate(-22.63 -30.25)" />
            </g>
          </svg>
        </div>

        {/* Phones: the Ops in focus hands off to Tevico (as in the wireframe) */}
        <div
          aria-hidden
          className="mt-8 flex flex-col items-center gap-3 border border-border bg-background px-4 py-6 md:hidden"
        >
          <span className="flex items-center gap-3">
            <span className="bg-secondary px-4 py-2.5 text-[15px] font-semibold text-primary-foreground">
              {all ? "CloudOps" : HEXES[focus].label}
            </span>
            <span className="h-[1.5px] w-7 bg-secondary" />
            <span className="flex size-12 items-center justify-center bg-[linear-gradient(135deg,#4CCBBF,#19AB9D_55%,#024C66)]">
              <svg width="18" height="29" viewBox="9 8 27.25 44.5" fill="#FFFFFF">
                <path d={T_PATH} />
              </svg>
            </span>
          </span>
        </div>

        <div className="relative z-10 mt-12 grid gap-4 md:grid-cols-3">
          {PILLARS.map((p) => (
            <article
              key={p.eyebrow}
              className="tv-card tv-pillar flex flex-col p-7 [&>*:not(.tv-torch)]:relative"
            >
              {/* torch: the cursor lights up a fine grid with signals streaking through it */}
              <Torch cell={10} signals={22} span={[380, 320]} />
              <span className="tv-ico tv-ico-solid flex size-11 items-center justify-center bg-primary text-white">
                <p.icon className={`size-5 ${p.anim}`} strokeWidth={1.7} aria-hidden />
              </span>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.08em] text-secondary">{p.eyebrow}</p>
              <h3 className="mt-1 text-xl [&_strong]:font-bold [&_strong]:text-secondary">{p.title}</h3>
              <p className="mt-2 flex-1 text-[15px] text-muted">{p.body}</p>
              <Link href={p.href} className="-my-2 mt-4 inline-flex min-h-11 items-center gap-1 self-start py-2 text-sm font-semibold text-secondary hover:underline">
                {p.cta} <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-12 text-balance text-center text-xl sm:text-3xl">
          You build what’s next. We <strong className="font-bold text-secondary">run</strong> what it takes.
        </p>
      </Container>
    </section>
  );
}
