"use client";

import { useEffect, useRef } from "react";

/*
 * A true halftone: a diagonal lattice of dots whose size follows the tone. Near the top the dots are so big
 * they almost merge (only small holes of the background show); toward the middle they shrink to fine
 * points; toward the bottom they grow again. Static; redrawn only on resize.
 *
 * Props: color ("r,g,b"), gap (lattice spacing, px).
 */
type Props = { color?: string; gap?: number; className?: string };

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

// tone 0 → 1 down the height: strong at the top, lightest a little below the middle, partly strong again at the bottom
const tone = (y: number) => Math.max(smooth(1 - y / 0.62), 0.8 * smooth((y - 0.6) / 0.4));

export function HalftoneField({ color = "76,203,191", gap = 9, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${color})`;
      const rowStep = gap / 2; // 45° lattice: every other row offset by half a column
      for (let r = 0, y = 0; y <= h + gap; r++, y = r * rowStep) {
        const t = tone(y / h);
        const rad = gap * (0.07 + 0.43 * t); // 0.5 × gap would close the holes entirely
        if (rad < 0.35) continue;
        const off = r % 2 ? gap / 2 : 0;
        ctx.beginPath();
        for (let x = off; x <= w + gap; x += gap) {
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [color, gap]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />;
}
