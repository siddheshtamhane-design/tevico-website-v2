"use client";

import { useEffect, useRef } from "react";

/*
 * Hero background: a ribbon of fine light fibres in subtle Tevico teal, flowing in an S-curve from the
 * bottom left (near, wide, brighter) to the top right (far, narrow, fainter) — that taper gives the
 * depth. Small glowing particles drift along the fibres. The ribbon sways slowly. Canvas; paused when
 * off screen; drawn once, still, for reduced motion.
 */
const STRANDS = 110;
const PARTICLES = 160;
const SEGMENTS = 70;

type Strand = { o: number; a: number; w: number; c: string; rb: number };

/* two ribbons that flow end to end across the whole hero — in from one edge, out at the other — and
   gather around the app screen: each ribbon is thin at the edges and swells (wider, brighter) where it
   passes behind the screen (at t = tc). The main one rises left → right; the second, fainter, runs
   right → left, so they cross behind the screen. */
const RIBBONS = [
  { x0: -0.08, dx: 1.18, y0: 0.8, dy: -0.6, tc: 0.66, spread: 0.24, freq: 1.4, amp: 0.1, phase: 0, speed: 0.0001, fade: 1 },
  { x0: 1.08, dx: -1.16, y0: 0.78, dy: -0.5, tc: 0.36, spread: 0.18, freq: 1.2, amp: 0.09, phase: 2.1, speed: -0.00008, fade: 0.65 },
];
// how much a ribbon is gathered at t (1 behind the screen → small at the edges)
const bump = (t: number, tc: number) => Math.exp(-(((t - tc) / 0.22) ** 2));
type Particle = { s: number; t: number; v: number; r: number };

/** mode "sweep": two ribbons crossing the area side to side. mode "rise": one straight column of fibres
 *  flowing from the bottom to the top of its area (used behind the hero visuals). */
export function FiberStream({ mode = "sweep" }: { mode?: "sweep" | "rise" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // o: position across the ribbon (-1…1); fibres near the middle are brighter
    const strands: Strand[] = Array.from({ length: STRANDS }, (_, i) => {
      const o = (Math.random() + Math.random() - 1) * 1; // denser in the middle
      const core = 1 - Math.abs(o);
      const rb = i % 3 === 2 ? 1 : 0; // a third of the fibres form the second ribbon
      return {
        o,
        rb,
        a: (0.05 + core * 0.2 + Math.random() * 0.05) * RIBBONS[rb].fade,
        w: 0.4 + Math.random() * 0.9,
        c: Math.random() < 0.2 ? "25,171,157" : "76,203,191",
      };
    });
    const particles: Particle[] = Array.from({ length: PARTICLES }, () => ({
      s: Math.floor(Math.random() * STRANDS),
      t: Math.random(),
      v: 0.00025 + Math.random() * 0.0006, // slow drift
      r: Math.random(),
    }));

    // a point on fibre o at t (0 = start edge … 1 = end edge), at time `time`
    const point = (o: number, t: number, time: number, rb = 0) => {
      if (mode === "rise") {
        // a near-straight column, bottom (t = 0) → top (t = 1); the second set of fibres sits a little to the side
        const cx = w * (rb ? 0.58 : 0.46);
        const spread = w * (rb ? 0.2 : 0.3);
        const sway = Math.sin(t * Math.PI * 1.2 + time * 0.0001 + o * 0.5 + rb * 2) * w * 0.025;
        return [cx + o * spread + sway, h * (1.04 - 1.08 * t)] as const;
      }
      const R = RIBBONS[rb];
      const spread = h * (R.spread * bump(t, R.tc) + 0.035); // swells behind the screen, thin at the edges
      const sway = Math.sin(t * Math.PI * R.freq + time * R.speed + o * 0.6 + R.phase) * h * R.amp;
      const x = R.x0 * w + t * R.dx * w + Math.sin(t * Math.PI * 2 + time * 0.00008 + R.phase) * w * 0.04;
      const y = h * (R.y0 + R.dy * t) + sway + o * spread;
      return [x, y] as const;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      // phones: the ribbon crosses the text, so keep it much fainter there
      ctx.globalAlpha = mode === "sweep" && w < 640 ? 0.4 : 1;
      ctx.globalCompositeOperation = "source-over"; // white background: plain blending
      for (const s of strands) {
        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const [x, y] = point(s.o, i / SEGMENTS, time, s.rb);
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        // brightest where the ribbon passes behind the screen, softer (never gone) towards both edges
        const R = RIBBONS[s.rb];
        const tc = R.x0 + R.dx * R.tc; // x (in widths) where the ribbon is gathered
        const g = mode === "rise" ? ctx.createLinearGradient(0, h, 0, 0) : ctx.createLinearGradient(0, 0, w, 0);
        if (mode === "rise") {
          // fade in from the bottom, strongest in the middle, fade out at the top
          g.addColorStop(0, `rgba(${s.c},0)`);
          g.addColorStop(0.5, `rgba(${s.c},${s.a})`);
          g.addColorStop(1, `rgba(${s.c},0)`);
        } else {
          g.addColorStop(0, `rgba(${s.c},${s.a * 0.35})`);
          g.addColorStop(Math.min(0.95, Math.max(0.05, tc)), `rgba(${s.c},${s.a})`);
          g.addColorStop(1, `rgba(${s.c},${s.a * 0.35})`);
        }
        ctx.strokeStyle = g;
        ctx.lineWidth = s.w;
        ctx.stroke();
      }
      for (const p of particles) {
        const s = strands[p.s];
        const [x, y] = point(s.o, p.t, time, s.rb);
        const near = (mode === "rise" ? Math.sin(p.t * Math.PI) : 0.3 + 0.7 * bump(p.t, RIBBONS[s.rb].tc)) * RIBBONS[s.rb].fade;
        const rad = (0.6 + p.r * 1.8) * (0.4 + near);
        const alpha = (0.2 + near * 0.55) * (0.5 + p.r * 0.5);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, rad * 3);
        glow.addColorStop(0, `rgba(25,171,157,${alpha})`);
        glow.addColorStop(0.35, `rgba(76,203,191,${alpha * 0.45})`);
        glow.addColorStop(1, "rgba(76,203,191,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, rad * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let last = 0;
    const loop = (time: number) => {
      const dt = last ? Math.min(50, time - last) : 16;
      last = time;
      for (const p of particles) {
        p.t += p.v * (dt / 16.7);
        if (p.t > 1) {
          p.t = 0;
          p.s = Math.floor(Math.random() * STRANDS);
        }
      }
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    if (reduce) {
      draw(0);
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [mode]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
