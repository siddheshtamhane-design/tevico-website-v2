"use client";

import { useEffect, useRef } from "react";

/*
 * A tall, slender ribbon made of thousands of tiny particles, running past the top and bottom of its frame
 * along a gentle S-curve. The ribbon twists slowly around its length like sheer fabric in a light current:
 * where a fold faces the viewer it opens into a wide, delicate veil; where it turns edge-on the particles
 * overlap into a narrow, dense strand. Two twist waves travel along it at different speeds, with a little
 * side-to-side sway. Particles sit on a fixed (u, v) grid on the surface, so it stays continuous and the
 * gaps between dots stay visible. Fixed, front-facing camera; a seamless 10 s loop; transparent background.
 *
 * Props: color (any "r,g,b"), angle (tilt of the ribbon's long axis from horizontal, degrees).
 */
const LOOP_MS = 10_000;
const ROWS = 320; // particles along the length
const COLS = 22; // particles across the width

type Props = { color?: string; angle?: number; className?: string };

export function ParticleRibbon({ color = "76,203,191", angle = 70, className = "" }: Props) {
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
    };
    resize();

    const TAU = Math.PI * 2;
    const draw = (ms: number) => {
      const t = (ms % LOOP_MS) / LOOP_MS; // 0 → 1 over the loop
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // tilt the whole ribbon: its long axis at `angle` degrees from horizontal
      ctx.translate(w / 2, h / 2);
      ctx.rotate(((90 - angle) * Math.PI) / 180);
      const L = Math.hypot(w, h) * 1.15; // long enough to run past the frame after rotation
      const halfW = Math.min(w, h) * 0.16; // half-width of the veil when fully open

      for (let r = 0; r < ROWS; r++) {
        const v = r / (ROWS - 1); // 0 (top) → 1 (bottom)
        const y = (v - 0.5) * L;
        // S-curve centre line, with a slow sway (whole cycles per loop → seamless)
        const x0 = Math.sin(v * TAU * 0.9) * halfW * 1.1 + Math.sin(TAU * t + v * 2) * halfW * 0.18;
        // twist: two waves travelling down the ribbon at different speeds (1 and 2 cycles per loop)
        const theta =
          1.15 * Math.sin(TAU * (v * 1.3 - t)) + 0.65 * Math.sin(TAU * (v * 2.1 - 2 * t) + 1.3) + 0.6;
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        const open = Math.abs(ct); // 1 = facing the viewer, 0 = edge-on
        for (let c = 0; c < COLS; c++) {
          const u = (c / (COLS - 1)) * 2 - 1; // -1 → 1 across the width
          const x = x0 + u * halfW * ct;
          const z = u * halfW * st; // depth: nearer particles a touch larger and brighter
          const near = 0.5 + 0.5 * (z / halfW);
          // where it is edge-on the dots crowd together, which already reads denser; keep alpha modest
          const a = (0.18 + 0.35 * near) * (0.55 + 0.45 * (1 - open * 0.4)) * (0.35 + 0.65 * Math.sin(Math.PI * v));
          ctx.fillStyle = `rgba(${color},${a.toFixed(3)})`;
          ctx.fillRect(x - 0.7, y - 0.7, 1.1 + near * 0.6, 1.1 + near * 0.6);
        }
      }
    };

    let raf = 0;
    let t0 = 0;
    const loop = (now: number) => {
      if (!t0) t0 = now;
      draw(now - t0);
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
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [color, angle]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />;
}
