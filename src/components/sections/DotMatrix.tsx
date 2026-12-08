"use client";

import { useEffect, useRef } from "react";

/*
 * Hero background: a dot-matrix field. A grid of small teal dots; clusters of cells light up as glowing
 * rings and fade, and a slow ambient pattern drifts across the grid. It fills its parent but stays clear
 * of any element marked [data-dot-avoid] inside that parent (the hero text), with a soft margin.
 * Canvas, ~30 fps, paused off screen; a still frame for reduced motion.
 */
const GAP = 26; // grid pitch, px
const MARGIN = 56; // clear space kept around the text, px
const FADE = 70; // distance over which dots fade back in, px
const SPAWN_MS = 90;

type Cluster = { c: number; r: number; w: number; h: number; t0: number; dur: number; tone: string };
const TONES = ["76,203,191", "76,203,191", "25,171,157", "111,227,215"];

export function DotMatrix() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const host = canvas?.closest(".tv-hero") ?? canvas?.parentElement; // search area for [data-dot-avoid]
    if (!canvas || !ctx || !host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let fade: Float32Array = new Float32Array(0); // per-cell: 0 under the text … 1 clear of it
    let clusters: Cluster[] = [];

    const layout = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      // how far each cell is from the text block(s)
      const base = canvas.getBoundingClientRect();
      const rects = [...host.querySelectorAll("[data-dot-avoid]")].map((el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - base.left - MARGIN, t: r.top - base.top - MARGIN, rt: r.right - base.left + MARGIN, b: r.bottom - base.top + MARGIN };
      });
      fade = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const x = c * GAP + GAP / 2;
          const y = r * GAP + GAP / 2;
          let f = 1;
          for (const q of rects) {
            const dx = Math.max(q.l - x, 0, x - q.rt);
            const dy = Math.max(q.t - y, 0, y - q.b);
            f = Math.min(f, Math.min(1, Math.hypot(dx, dy) / FADE));
          }
          fade[r * cols + c] = f;
        }
    };
    layout();
    // re-measure once fonts and layout have settled (the text block can move)
    document.fonts?.ready.then(() => layout());
    const settle = setTimeout(layout, 600);

    const spawn = (now: number) => {
      // a small block of cells, like the reference's clusters (1–4 wide, 1–3 tall)
      const cw = 1 + Math.floor(Math.random() * 4);
      const ch = 1 + Math.floor(Math.random() * 3);
      const c = Math.floor(Math.random() * cols);
      const r = Math.floor(Math.random() * rows);
      if (fade[r * cols + c] < 0.5) return; // don't light up under the text
      clusters.push({ c, r, w: cw, h: ch, t0: now, dur: 1600 + Math.random() * 2200, tone: TONES[Math.floor(Math.random() * TONES.length)] });
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      clusters = clusters.filter((k) => now - k.t0 < k.dur);
      // brightness from clusters, per cell
      const lit = new Float32Array(cols * rows);
      const tone: string[] = [];
      for (const k of clusters) {
        const p = (now - k.t0) / k.dur;
        const v = Math.sin(p * Math.PI); // rise and fall
        for (let r = k.r; r < Math.min(rows, k.r + k.h); r++)
          for (let c = k.c; c < Math.min(cols, k.c + k.w); c++) {
            const i = r * cols + c;
            if (v > lit[i]) {
              lit[i] = v;
              tone[i] = k.tone;
            }
          }
      }
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const f = fade[i];
          if (f <= 0) continue;
          const x = c * GAP + GAP / 2;
          const y = r * GAP + GAP / 2;
          // a slow ambient pattern drifting across the grid
          const amb = Math.max(0, Math.sin(c * 0.33 + now * 0.0005) * Math.sin(r * 0.41 - now * 0.0004));
          const b = Math.max(lit[i], amb * 0.45) * f;
          if (b > 0.55) {
            const col = tone[i] ?? "76,203,191";
            // glowing ring
            const halo = ctx.createRadialGradient(x, y, 0, x, y, 14);
            halo.addColorStop(0, `rgba(${col},${0.35 * b})`);
            halo.addColorStop(1, `rgba(${col},0)`);
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(x, y, 14, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = `rgba(${col},${b})`;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(x, y, 6.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = `rgba(${col},${0.25 * b})`;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
          } else if (b > 0.22) {
            ctx.fillStyle = `rgba(25,171,157,${0.25 + b * 0.6})`;
            ctx.beginPath();
            ctx.arc(x, y, 2.6, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(76,203,191,${(0.18 + b) * f})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
    };

    let raf = 0;
    let last = 0;
    let lastSpawn = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 fps is plenty for this
      last = now;
      while (now - lastSpawn > SPAWN_MS) {
        spawn(now);
        lastSpawn += SPAWN_MS;
        if (now - lastSpawn > 2000) lastSpawn = now;
      }
      draw(now);
    };

    const ro = new ResizeObserver(() => {
      layout();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    if (reduce) {
      for (let i = 0; i < 40; i++) spawn(0);
      draw(800);
      return () => {
        clearTimeout(settle);
        ro.disconnect();
      };
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        lastSpawn = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);
    return () => {
      clearTimeout(settle);
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
