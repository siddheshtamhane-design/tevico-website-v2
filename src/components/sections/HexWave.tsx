"use client";

import { useEffect, useRef } from "react";

/*
 * Hero background: tightly packed white hexagons that are invisible at rest — the hero just reads as
 * white. Every few seconds a wave rolls across the screen (diagonally, left → right) like a Mexican
 * wave: each hexagon in its path pops out of the surface (lifts, with a soft side and shadow) and sinks
 * back into place. Nothing else moves. Canvas, paused off screen; nothing drawn for reduced motion.
 */
const R = 22; // hex radius (centre → corner), px
const GAP = 0.6; // tightly packed
const WAVE_MS = 3200; // time for the wave to cross
const REST_MS = 2600; // pause before the next wave
const BAND = 170; // width of the wave, px
const DEPTH = 7; // how far a tile pops out, px

export function HexWave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let cells: { x: number; y: number; k: number }[] = [];

    // pointy-top hexagons in offset rows
    const layout = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const hw = Math.sqrt(3) * R; // tile width
      const vh = 1.5 * R; // row step
      cells = [];
      for (let row = -1, y = -R; y < h + R; row++, y += vh)
        for (let x = row % 2 ? hw / 2 : 0; x < w + hw; x += hw) cells.push({ x, y, k: (x + y) * 0.5 });
      cells.sort((a, b) => a.y - b.y);
    };
    layout();

    const hex = (cx: number, cy: number, sx: number, s: number) => {
      const r = (R - GAP) * s;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        const px = cx + Math.cos(a) * r * sx;
        const py = cy + Math.sin(a) * r;
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      }
      ctx.closePath();
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      // where the wave front is right now (it travels the field's diagonal, then rests)
      const cycle = WAVE_MS + REST_MS;
      const p = (now % cycle) / WAVE_MS;
      const span = (w + h) * 0.5 + BAND * 2;
      const front = p <= 1 ? -BAND + p * span : Infinity;

      // only tiles inside the wave are drawn; at rest the surface is plain white
      const lifted: { x: number; y: number; e: number }[] = [];
      for (const c of cells) {
        if (front === Infinity) break;
        const d = Math.abs(c.k - front);
        if (d >= BAND) continue;
        const e = Math.sin((1 - d / BAND) * Math.PI * 0.5) ** 2; // 0 at the band's edges → 1 at its crest
        lifted.push({ x: c.x, y: c.y, e });
      }
      // each lifted tile, top rows first so lower tiles overlap the ones above: shadow, side, face
      for (const t of lifted) {
        const grow = 1 + 0.03 * t.e;
        hex(t.x + 2 * t.e, t.y + DEPTH * t.e * 0.6, 1, grow + 0.02 * t.e);
        ctx.fillStyle = `rgba(2,76,102,${0.08 * t.e})`;
        ctx.fill();
        hex(t.x, t.y - DEPTH * t.e * 0.35, 1, grow);
        ctx.fillStyle = `rgba(214,228,236,${t.e})`;
        ctx.fill();
        const y = t.y - DEPTH * t.e;
        hex(t.x, y, 1, grow);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = `rgba(2,76,102,${0.12 * t.e})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.strokeStyle = `rgba(165,228,222,${0.6 * t.e})`;
        ctx.beginPath();
        const r = (R - GAP) * grow;
        ctx.moveTo(t.x - Math.cos(Math.PI / 6) * r, y - r / 2);
        ctx.lineTo(t.x, y - r);
        ctx.lineTo(t.x + Math.cos(Math.PI / 6) * r, y - r / 2);
        ctx.stroke();
      }
    };

    let raf = 0;
    let last = 0;
    let t0 = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 16) return;
      last = now;
      draw(now - t0);
    };
    const ro = new ResizeObserver(() => {
      layout();
      if (reduce) ctx.clearRect(0, 0, w, h);
    });
    ro.observe(canvas);
    if (reduce) {
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        if (!t0) t0 = performance.now() - WAVE_MS - REST_MS + 800; // first wave starts soon after load
        raf = requestAnimationFrame(loop);
      }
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
