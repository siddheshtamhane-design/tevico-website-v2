"use client";

import { useEffect, useRef } from "react";

/*
 * Final CTA background: a loose, irregular cluster of stars travelling through space, left → right.
 * The cluster is built from a few random clumps (no wave shape). Every star has its own depth and its
 * own speed — near stars are bigger, brighter and faster — so the cluster drifts, stretches and
 * shifts as it moves, instead of sliding along as one block. When it has crossed, a new random
 * cluster forms on the left. A thin field of loose stars drifts behind at mixed speeds, and now and
 * then a star blinks Tevico teal. Canvas; paused off screen; still for reduced motion.
 */
const CLUSTER = 240;
const FIELD = 110;
const BASE_SPEED = 22; // px per second for a mid-depth star

type Star = { x: number; y: number; z: number; v: number; vy: number; tw: number; next: number };

export function StarCluster() {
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

    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; // ≈ -1…1, bell-shaped
    const star = (x: number, y: number): Star => {
      const z = Math.random(); // 0 far … 1 near
      return {
        x,
        y,
        z,
        v: BASE_SPEED * (0.45 + z * 1.1) * (0.8 + Math.random() * 0.5), // own speed: depth × a random factor
        vy: (Math.random() - 0.5) * 6,
        tw: 0,
        next: 4 + Math.random() * 18, // seconds until this star may blink
      };
    };

    // a new cluster: 3–5 random clumps of different sizes, starting just off the left edge
    const makeCluster = (offscreen: boolean): Star[] => {
      const clumps = Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => ({
        cx: (Math.random() - 0.5) * 0.5 * w,
        cy: h * (0.2 + Math.random() * 0.6),
        sx: w * (0.05 + Math.random() * 0.12),
        sy: h * (0.08 + Math.random() * 0.18),
        share: 0.5 + Math.random(),
      }));
      const total = clumps.reduce((a, c) => a + c.share, 0);
      const startX = offscreen ? -0.35 * w : 0.25 * w;
      const out: Star[] = [];
      for (const c of clumps) {
        const n = Math.round((CLUSTER * c.share) / total);
        for (let i = 0; i < n; i++) out.push(star(startX + c.cx + gauss() * c.sx, c.cy + gauss() * c.sy));
      }
      return out;
    };

    let cluster = makeCluster(false);
    const field: Star[] = Array.from({ length: FIELD }, () => {
      const s = star(Math.random() * w, Math.random() * h);
      s.v *= 0.35; // background stars are slower
      s.z *= 0.6;
      return s;
    });

    const drawStar = (s: Star) => {
      const r = 0.4 + s.z * 1.5;
      const a = 0.25 + s.z * 0.7;
      if (s.tw > 0) {
        // blink: swell and flash Tevico teal with a glow
        const k = Math.sin(Math.min(1, s.tw) * Math.PI);
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 6);
        g.addColorStop(0, `rgba(111,227,215,${0.9 * k})`);
        g.addColorStop(1, "rgba(76,203,191,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r * 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(76,203,191,${Math.max(a, k)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r * (1 + k), 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const step = (dt: number) => {
      for (const s of [...field, ...cluster]) {
        s.x += s.v * dt;
        s.y += s.vy * dt;
        s.next -= dt;
        if (s.tw > 0) s.tw = s.tw + dt * 1.6 > 1 ? 0 : s.tw + dt * 1.6;
        else if (s.next <= 0) {
          s.tw = 0.001;
          s.next = 10 + Math.random() * 20;
        }
      }
      for (const s of field) if (s.x > w + 4) Object.assign(s, { x: -4, y: Math.random() * h });
      // once the whole cluster has left, a new one forms
      if (cluster.every((s) => s.x > w + 10)) cluster = makeCluster(true);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of field) drawStar(s);
      for (const s of cluster) drawStar(s);
    };

    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
      last = t;
      step(dt);
      draw();
      raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(canvas);
    if (reduce) {
      draw();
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

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
