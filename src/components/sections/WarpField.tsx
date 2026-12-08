"use client";

import { useEffect, useRef } from "react";

/*
 * Hero background: a warp-speed starfield in Tevico teal. Stars fly out from a vanishing point behind
 * the title and stretch into streaks as they come closer — far stars are tiny, faint and slow, near
 * ones long, bright and fast — which gives the depth. A few streaks are deep teal and pale teal for
 * variety. Drawn on a canvas; paused when off screen; a still field for reduced motion.
 */
const COUNT = 420;
const SPEED = 0.0055; // z units per frame at 60 fps
const TEALS = ["76,203,191", "76,203,191", "76,203,191", "25,171,157", "165,228,222", "232,251,249"];

type Star = { x: number; y: number; z: number; pz: number; c: string };

export function WarpField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawn = (s: Partial<Star> = {}): Star => {
      const z = s.z ?? 1;
      return { x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z, pz: z, c: TEALS[Math.floor(Math.random() * TEALS.length)] };
    };
    const stars = Array.from({ length: COUNT }, () => spawn({ z: 0.05 + Math.random() * 0.95 }));

    // vanishing point sits behind the title, a little above centre
    const project = (x: number, y: number, z: number) => {
      const f = Math.max(w, h) * 0.5;
      return [w / 2 + (x / z) * f, h * 0.38 + (y / z) * f];
    };

    const draw = (step: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.pz = s.z;
        s.z -= step;
        if (s.z <= 0.02) Object.assign(s, spawn());
        const [x, y] = project(s.x, s.y, s.z);
        const [px, py] = project(s.x, s.y, s.pz + step * 9); // tail: where the star was a few frames ago
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) {
          Object.assign(s, spawn());
          continue;
        }
        const near = 1 - s.z; // 0 far → 1 near
        const alpha = Math.min(1, 0.08 + near * near * 0.9);
        const width = 0.4 + near * near * 2.6;
        const g = ctx.createLinearGradient(px, py, x, y);
        g.addColorStop(0, `rgba(${s.c},0)`);
        g.addColorStop(1, `rgba(${s.c},${alpha})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    };

    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      const dt = last ? Math.min(50, t - last) : 16;
      last = t;
      draw(SPEED * (dt / 16.7));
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
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
