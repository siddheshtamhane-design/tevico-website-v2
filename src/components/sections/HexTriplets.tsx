"use client";

import { useEffect, useState, type ReactNode } from "react";

/*
 * Hero background (white only, kept quiet so the text, button and illustrations stay the focus): triplets
 * of linked hexagon tiles in a very soft Comprinno-blue → Tevico-teal gradient. Every few seconds one
 * triplet lights up — all three tiles at once — while the others twinkle faintly on their own. Depth comes
 * only from size and blur: near triplets are larger and sharp, deep ones small and soft. Each time a
 * triplet lights up, the title words CloudOps → Security → Compliance sweep in turn ("tv-hex-blink").
 */
const CYCLE_MS = 3600; // one triplet lights up every 3.6 s
const WORD_STAGGER_MS = 380; // CloudOps, then Security, then Compliance
const BLINK = "tv-hex-blink";

// where each triplet sits (% of the hero), how big, how blurred (deeper = smaller + blurrier)
const TRIPLETS = [
  { x: 84, y: 12, s: 1, blur: 0 }, // front, top right
  { x: 8, y: 74, s: 0.55, blur: 3 },
  { x: 56, y: 6, s: 0.42, blur: 5 },
  { x: 93, y: 70, s: 0.7, blur: 1.5 },
  { x: 34, y: 88, s: 0.38, blur: 6 },
];

const R = 26; // hex radius at scale 1
const W = Math.sqrt(3) * R;
const hexPoints = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
// three linked pointy-top hexagons: two side by side, one nested below between them
const CENTRES = [
  [R + 2, R + 2],
  [R + 2 + W, R + 2],
  [R + 2 + W / 2, R + 2 + 1.5 * R],
];
const VB_W = 2 * W + 4;
const VB_H = 3.5 * R + 4;

export function HexTriplets() {
  const [lit, setLit] = useState<{ t: number; n: number }>({ t: -1, n: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 0;
    let n = 0;
    const fire = () => {
      n += 1;
      setLit({ t, n });
      [0, 1, 2].forEach((w) => timers.push(setTimeout(() => window.dispatchEvent(new CustomEvent(BLINK, { detail: w })), w * WORD_STAGGER_MS)));
      t = (t + 1) % TRIPLETS.length;
    };
    timers.push(setTimeout(fire, 900));
    const iv = setInterval(fire, CYCLE_MS);
    return () => {
      clearInterval(iv);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {TRIPLETS.map((p, i) => (
        <svg
          key={i}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: VB_W * 1.6 * p.s, filter: p.blur ? `blur(${p.blur}px)` : undefined }}
        >
          <defs>
            <linearGradient id={`tvTri${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0088F8" />
              <stop offset="1" stopColor="#4CCBBF" />
            </linearGradient>
          </defs>
          {/* the whole triplet lights up at once (soft); otherwise it twinkles faintly on its own */}
          <g
            key={lit.t === i ? `lit-${lit.n}` : "idle"}
            className={lit.t === i ? "tv-tri-blink" : "tv-tri-twinkle"}
            style={lit.t === i ? undefined : { animationDelay: `${-i * 1.9}s`, animationDuration: `${6 + i * 1.3}s` }}
          >
            {CENTRES.map(([cx, cy], k) => (
              <polygon key={k} points={hexPoints(cx, cy, R - 1.5)} fill={`url(#tvTri${i})`} />
            ))}
          </g>
        </svg>
      ))}
    </div>
  );
}

/** A title word that sweeps a blue → teal gradient left to right whenever its hexagon tile blinks. */
export function HeroWord({ i, children }: { i: number; children: ReactNode }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const on = (e: Event) => {
      if ((e as CustomEvent<number>).detail === i) setN((v) => v + 1);
    };
    window.addEventListener(BLINK, on);
    return () => window.removeEventListener(BLINK, on);
  }, [i]);
  return (
    <span key={n} className={n ? "tv-word-sweep" : undefined}>
      {children}
    </span>
  );
}

/** Drives the title-word sweeps on its own (no hexagons): CloudOps → Security → Compliance, every few seconds. */
export function WordSweepClock({ every = 4200 }: { every?: number }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const fire = () => [0, 1, 2].forEach((w) => timers.push(setTimeout(() => window.dispatchEvent(new CustomEvent(BLINK, { detail: w })), w * WORD_STAGGER_MS)));
    timers.push(setTimeout(fire, 900));
    const iv = setInterval(fire, every);
    return () => {
      clearInterval(iv);
      timers.forEach(clearTimeout);
    };
  }, [every]);
  return null;
}
