"use client";

import { useEffect, useRef } from "react";

/*
 * A dot-grid wave: a fine grid of faded teal dots that ripples like fabric — each dot is pushed by a few
 * slow, overlapping waves, so the rows bunch up and spread out as the swells pass. Canvas, ~30 fps,
 * paused off screen; still for reduced motion.
 */
const GAP = 11; // grid pitch, px

/** tone "light": pale dots for a dark background; "dark": faded teal dots for a light background. */
export function DotWave({ tone = "light" }: { tone?: "light" | "dark" }) {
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

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const s = t * 0.00035;
      for (let gx = -2; gx * GAP < w + GAP * 2; gx++) {
        for (let gy = -2; gy * GAP < h + GAP * 2; gy++) {
          const x0 = gx * GAP;
          const y0 = gy * GAP;
          // two crossing swells push dots sideways and up/down; a third folds the fabric
          const a = Math.sin(x0 * 0.012 + y0 * 0.006 + s * 1.3);
          const b = Math.sin(y0 * 0.018 - x0 * 0.004 - s);
          const c = Math.sin((x0 + y0) * 0.008 + s * 0.7);
          const x = x0 + a * 16 + c * 10;
          const y = y0 + b * 14 + a * 6;
          // dots catch more light on the crests
          const lift = (a + b + c + 3) / 6; // 0…1
          ctx.fillStyle = tone === "dark" ? `rgba(25,171,157,${(0.28 + lift * 0.3).toFixed(3)})` : `rgba(165,228,222,${(0.12 + lift * 0.4).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 0.7 + lift * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 33) return;
      last = t;
      draw(t);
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
  }, [tone]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
