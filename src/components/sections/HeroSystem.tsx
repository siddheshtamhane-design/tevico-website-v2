"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Hero visual: one system diagram, readable at a glance, on a 6-second loop. Three parts, big and few:
 *   YOUR CLOUD (left) is scanned → its data runs into the TEVICO AI engine (centre), which fires →
 *   three outcomes (right), each one big number: cost down, security score up, compliance passing.
 * Thin 1px structure, monospace labels, Tevico teal with Comprinno blue for live signal. SVG + SMIL, paused when
 * off screen; with reduced motion it shows the finished state.
 */

const LOOP = 6; // seconds
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const INK = "#0B3A44";
const LINE = "#BFE6E1";
const TEAL = "#4CCBBF";
const DEEP = "#0F8076";
const BLUE = "#0088F8";

/** keyTimes helper: moments (s) as fractions of the loop */
const kt = (...s: number[]) => s.map((x) => (x / LOOP).toFixed(3)).join(";");
const r2 = (n: number) => +n.toFixed(2);

/* resource glyphs, drawn in a 28×28 box and scaled up */
function Glyph({ kind, x, y, hot }: { kind: number; x: number; y: number; hot: boolean }) {
  const c = hot ? BLUE : DEEP;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="52" height="52" fill={hot ? "#EEF6FF" : "#fff"} stroke={hot ? BLUE : LINE} strokeWidth="1.2" />
      <g transform="translate(6 6) scale(1.43)" fill="none" stroke={c} strokeWidth="1.1" strokeLinecap="round">
        {kind === 0 && (
          <>
            <rect x="9" y="9" width="10" height="10" />
            <path d="M12 6v3M16 6v3M12 19v3M16 19v3M6 12h3M6 16h3M19 12h3M19 16h3" />
          </>
        )}
        {kind === 1 && (
          <>
            <ellipse cx="14" cy="9" rx="6" ry="2.2" />
            <path d="M8 9v10c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2V9M8 14c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2" />
          </>
        )}
        {kind === 2 && <path d="M7 9h14l-2 12H9zM7 9c0-1.2 3-2 7-2s7 .8 7 2" />}
        {kind === 3 && (
          <>
            <circle cx="14" cy="8" r="2" />
            <circle cx="8" cy="20" r="2" />
            <circle cx="20" cy="20" r="2" />
            <path d="M13 10l-4 8M15 10l4 8M10 20h8" />
          </>
        )}
        {kind === 4 && (
          <>
            <rect x="6" y="6" width="7" height="7" />
            <rect x="15" y="6" width="7" height="7" />
            <rect x="6" y="15" width="7" height="7" />
            <rect x="15" y="15" width="7" height="7" />
          </>
        )}
        {kind === 5 && (
          <>
            <circle cx="10" cy="14" r="4" />
            <path d="M14 14h9M20 14v3M23 14v3" />
          </>
        )}
      </g>
    </g>
  );
}

/* a packet that runs one trace once per loop, between two moments (s) */
function Packet({ path, from, to, color = BLUE }: { path: string; from: number; to: number; color?: string }) {
  return (
    <g opacity="0">
      <circle r="7" fill={color} opacity="0.18" />
      <circle r="3.2" fill={color} />
      <animateMotion dur={`${LOOP}s`} repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes={kt(0, from, to, LOOP)}>
        <mpath href={`#${path}`} />
      </animateMotion>
      <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes={kt(0, from, from + 0.05, to - 0.05, to, LOOP)} />
    </g>
  );
}

/* appears at a moment and stays until the loop resets */
function Reveal({ at, children }: { at: number; children: ReactNode }) {
  return (
    <g opacity="0">
      {children}
      <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" values="0;0;1;1;0" keyTimes={kt(0, at, at + 0.25, LOOP - 0.35, LOOP)} />
    </g>
  );
}

// layout (viewBox 640 × 420)
const CLOUD = { x: 8, y: 62, w: 172, h: 296 };
const CX = 320;
const CY = 210;
const OUT_X = 462;
const OUT_W = 170;
const OUT_H = 100;
const OUTS = [45, 160, 275]; // card tops; centres at +50
const LAYERS = [
  { x: CX - 38, ys: [180, 210, 240] },
  { x: CX, ys: [165, 195, 225, 255] },
  { x: CX + 38, ys: [180, 210, 240] },
];

export function HeroSystem() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svg.setCurrentTime(LOOP - 0.6);
      svg.pauseAnimations();
      return;
    }
    const io = new IntersectionObserver(([en]) => (en.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  const right = CLOUD.x + CLOUD.w;
  return (
    <div className="tv-hero-screen relative z-10 mx-auto">
      <svg
        ref={ref}
        viewBox="0 0 640 420"
        className="block h-auto w-full"
        role="img"
        aria-label="Your cloud is scanned and its data flows into the Tevico AI engine, which turns it into lower cost, a higher security score and passing compliance checks."
        style={{ fontFamily: MONO }}
      >
        <defs>
          <pattern id="hs-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="#CFE9E6" />
          </pattern>
          <radialGradient id="hs-core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={BLUE} stopOpacity="0.12" />
            <stop offset="0.6" stopColor={TEAL} stopOpacity="0.07" />
            <stop offset="1" stopColor={TEAL} stopOpacity="0" />
          </radialGradient>
          <path id="hs-i0" d={`M${right} 140 H214 V186 H${CX - 80}`} />
          <path id="hs-i1" d={`M${right} 210 H${CX - 84}`} />
          <path id="hs-i2" d={`M${right} 280 H214 V234 H${CX - 80}`} />
          <path id="hs-o0" d={`M${CX + 80} 186 H428 V95 H${OUT_X}`} />
          <path id="hs-o1" d={`M${CX + 84} 210 H${OUT_X}`} />
          <path id="hs-o2" d={`M${CX + 80} 234 H428 V325 H${OUT_X}`} />
        </defs>

        <rect width="640" height="420" fill="url(#hs-grid)" opacity="0.7" />

        {/* traces */}
        <g fill="none" stroke={LINE} strokeWidth="1.4">
          {["hs-i0", "hs-i1", "hs-i2", "hs-o0", "hs-o1", "hs-o2"].map((id) => (
            <use key={id} href={`#${id}`} />
          ))}
        </g>

        {/* 1 — YOUR CLOUD */}
        <rect x={CLOUD.x} y={CLOUD.y} width={CLOUD.w} height={CLOUD.h} fill="#fff" stroke={LINE} strokeWidth="1.2" />
        <rect x={CLOUD.x} y={CLOUD.y} width={CLOUD.w} height="36" fill="#F2FAF9" stroke={LINE} strokeWidth="1.2" />
        <path d={`M${CLOUD.x + 14} ${CLOUD.y + 24}h14a4.2 4.2 0 0 0 0-8.4 5.8 5.8 0 0 0-11-1.4 3.9 3.9 0 0 0-3 9.8z`} fill="none" stroke={DEEP} strokeWidth="1.5" />
        <text x={CLOUD.x + 38} y={CLOUD.y + 23} fontSize="12" fontWeight="700" fill={INK} letterSpacing="1.2">
          YOUR CLOUD
        </text>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <Glyph key={k} kind={k} x={CLOUD.x + 26 + (k % 2) * 68} y={CLOUD.y + 56 + Math.floor(k / 2) * 66} hot={k === 2 || k === 5} />
        ))}
        <Reveal at={1.4}>
          <text x={CLOUD.x + CLOUD.w / 2} y={CLOUD.y + CLOUD.h - 16} fontSize="11.5" fill={DEEP} textAnchor="middle" fontWeight="700">
            ✓ SCANNED
          </text>
        </Reveal>
        {/* scan line */}
        <rect x={CLOUD.x + 1} width={CLOUD.w - 2} height="2" fill={BLUE} opacity="0">
          <animate attributeName="y" dur={`${LOOP}s`} repeatCount="indefinite" values={`${CLOUD.y + 40};${CLOUD.y + 40};${CLOUD.y + CLOUD.h - 40};${CLOUD.y + CLOUD.h - 40}`} keyTimes={kt(0, 0.1, 1.3, LOOP)} />
          <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" values="0;0;0.85;0.85;0;0" keyTimes={kt(0, 0.1, 0.2, 1.2, 1.3, LOOP)} />
        </rect>

        <Packet path="hs-i0" from={1.3} to={2.1} />
        <Packet path="hs-i1" from={1.45} to={2.1} />
        <Packet path="hs-i2" from={1.6} to={2.4} />

        {/* 2 — TEVICO AI */}
        <circle cx={CX} cy={CY} r="130" fill="url(#hs-core)" />
        <circle cx={CX} cy={CY} r="84" fill="#fff" stroke={LINE} strokeWidth="1.2" />
        <circle cx={CX} cy={CY} r="93" fill="none" stroke={TEAL} strokeWidth="1.2" strokeDasharray="2 7" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`360 ${CX} ${CY}`} dur="40s" repeatCount="indefinite" />
        </circle>
        <circle cx={CX} cy={CY} r="84" fill="none" stroke={BLUE} strokeWidth="2" pathLength="100" strokeDasharray="20 80" opacity="0" transform={`rotate(-90 ${CX} ${CY})`}>
          <animate attributeName="stroke-dashoffset" dur={`${LOOP}s`} repeatCount="indefinite" values="0;0;-200;-200" keyTimes={kt(0, 2.1, 3.7, LOOP)} />
          <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes={kt(0, 2.1, 2.3, 3.5, 3.7, LOOP)} />
        </circle>
        <g stroke={LINE} strokeWidth="1.2">
          {Array.from({ length: 24 }, (_, k) => {
            const t = (k / 24) * Math.PI * 2;
            const rr = k % 6 ? 104 : 109;
            return <line key={k} x1={r2(CX + Math.cos(t) * 100)} y1={r2(CY + Math.sin(t) * 100)} x2={r2(CX + Math.cos(t) * rr)} y2={r2(CY + Math.sin(t) * rr)} />;
          })}
        </g>
        <g stroke={TEAL} strokeWidth="1" opacity="0.5">
          {LAYERS.slice(0, 2).flatMap((L, li) =>
            L.ys.flatMap((y1) => LAYERS[li + 1].ys.map((y2) => <line key={`${li}-${y1}-${y2}`} x1={L.x} y1={y1} x2={LAYERS[li + 1].x} y2={y2} />)),
          )}
        </g>
        {LAYERS.slice(0, 2).map((L, li) => (
          <g key={li} stroke={BLUE} strokeWidth="1.3" opacity="0">
            {L.ys.flatMap((y1) => LAYERS[li + 1].ys.map((y2) => <line key={`${y1}-${y2}`} x1={L.x} y1={y1} x2={LAYERS[li + 1].x} y2={y2} />))}
            <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" values="0;0;0.75;0;0" keyTimes={kt(0, 2.3 + li * 0.45, 2.55 + li * 0.45, 3.0 + li * 0.45, LOOP)} />
          </g>
        ))}
        {LAYERS.map((L, li) =>
          L.ys.map((y) => (
            <g key={`${li}-${y}`}>
              <circle cx={L.x} cy={y} r="6.5" fill="#fff" stroke={DEEP} strokeWidth="1.4" />
              <circle cx={L.x} cy={y} r="3" fill={BLUE} opacity="0.15">
                <animate attributeName="opacity" dur={`${LOOP}s`} repeatCount="indefinite" values="0.15;0.15;1;0.15;0.15" keyTimes={kt(0, 2.2 + li * 0.45, 2.45 + li * 0.45, 2.95 + li * 0.45, LOOP)} />
              </circle>
            </g>
          )),
        )}
        <text x={CX} y={CY - 120} fontSize="13" fill={DEEP} textAnchor="middle" letterSpacing="2.4" fontWeight="700">
          TEVICO AI
        </text>

        <Packet path="hs-o0" from={3.3} to={4.0} color={TEAL} />
        <Packet path="hs-o1" from={3.45} to={4.0} color={TEAL} />
        <Packet path="hs-o2" from={3.6} to={4.3} color={TEAL} />

        {/* 3 — outcomes: one big number each */}
        {OUTS.map((y) => (
          <rect key={y} x={OUT_X} y={y} width={OUT_W} height={OUT_H} fill="#fff" stroke={LINE} strokeWidth="1.2" />
        ))}
        {(
          [
            ["COST", OUTS[0]],
            ["SECURITY", OUTS[1]],
            ["COMPLIANCE", OUTS[2]],
          ] as const
        ).map(([t, y]) => (
          <text key={t} x={OUT_X + 14} y={y + 24} fontSize="11.5" fill={DEEP} letterSpacing="1.4" fontWeight="700">
            {t}
          </text>
        ))}

        {/* cost: −32% and a falling trend */}
        <Reveal at={4.1}>
          <text x={OUT_X + 14} y={OUTS[0] + 72} fontSize="30" fill={INK} fontWeight="700">
            −32%
          </text>
        </Reveal>
        <path
          d={`M${OUT_X + 112} ${OUTS[0] + 40} L${OUT_X + 126} ${OUTS[0] + 46} L${OUT_X + 138} ${OUTS[0] + 44} L${OUT_X + 148} ${OUTS[0] + 64} L${OUT_X + 158} ${OUTS[0] + 76}`}
          fill="none"
          stroke={DEEP}
          strokeWidth="2.2"
          strokeLinejoin="round"
          pathLength="100"
          strokeDasharray="100"
        >
          <animate attributeName="stroke-dashoffset" dur={`${LOOP}s`} repeatCount="indefinite" values="100;100;0;0" keyTimes={kt(0, 4.0, 4.8, LOOP)} />
        </path>
        <Reveal at={4.7}>
          <circle cx={OUT_X + 158} cy={OUTS[0] + 76} r="3.6" fill={BLUE} />
        </Reveal>

        {/* security: 94 and a filling gauge */}
        <Reveal at={4.3}>
          <text x={OUT_X + 14} y={OUTS[1] + 72} fontSize="30" fill={INK} fontWeight="700">
            94
            <tspan fontSize="13" fill={DEEP} fontWeight="600" dx="4">
              /100
            </tspan>
          </text>
        </Reveal>
        <path d={`M${OUT_X + 106} ${OUTS[1] + 76} a26 26 0 0 1 52 0`} fill="none" stroke="#E3F5F3" strokeWidth="8" />
        <path d={`M${OUT_X + 106} ${OUTS[1] + 76} a26 26 0 0 1 52 0`} fill="none" stroke={TEAL} strokeWidth="8" pathLength="100" strokeDasharray="100">
          <animate attributeName="stroke-dashoffset" dur={`${LOOP}s`} repeatCount="indefinite" values="100;100;6;6" keyTimes={kt(0, 4.1, 5.0, LOOP)} />
        </path>

        {/* compliance: standards passing, one by one */}
        {["CIS", "SOC 2", "ISO"].map((t, k) => (
          <g key={t}>
            <rect x={OUT_X + 14 + k * 50} y={OUTS[2] + 44} width="44" height="40" fill="#F4FAF9" stroke={LINE} />
            <text x={OUT_X + 36 + k * 50} y={OUTS[2] + 60} fontSize="10.5" fill={INK} textAnchor="middle" fontWeight="700">
              {t}
            </text>
            <Reveal at={4.3 + k * 0.3}>
              <rect x={OUT_X + 14 + k * 50} y={OUTS[2] + 44} width="44" height="40" fill={TEAL} />
              <text x={OUT_X + 36 + k * 50} y={OUTS[2] + 60} fontSize="10.5" fill="#00141C" textAnchor="middle" fontWeight="700">
                {t}
              </text>
              <path d={`M${OUT_X + 30 + k * 50} ${OUTS[2] + 71} l4 4 l8 -8`} fill="none" stroke="#00141C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </Reveal>
          </g>
        ))}
      </svg>
    </div>
  );
}
