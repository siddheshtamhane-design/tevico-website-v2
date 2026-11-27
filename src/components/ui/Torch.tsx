"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/*
 * Cursor torch: drop inside any `relative` box. While the pointer is over that box, a soft teal
 * light follows it and reveals a fine teal grid with signals streaking along the grid lines.
 * Styles: .tv-torch* in globals.css.
 */
type Props = {
  cell?: number; // grid pitch in px
  radius?: number; // light radius in px
  signals?: number; // how many streaks
  span?: [number, number]; // area (px) the streaks are spread over: [width, height]
  tone?: "teal" | "light"; // "light" = white grid and signals, for teal backgrounds
  className?: string;
};

export function Torch({ cell = 10, radius = 170, signals = 16, span = [400, 340], tone = "teal", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const on = () => el.classList.add("is-on");
    const off = () => el.classList.remove("is-on");
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerenter", on);
    host.addEventListener("pointerleave", off);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerenter", on);
      host.removeEventListener("pointerleave", off);
    };
  }, []);

  // deterministic spread (same on server and client): alternate rows/columns, each on a grid line
  const cols = Math.floor(span[0] / cell);
  const rows = Math.floor(span[1] / cell);
  const streaks = Array.from({ length: signals }, (_, i) => {
    const across = i % 2 === 0;
    const at = cell * (1 + ((i * 37 + 11) % ((across ? rows : cols) - 1)));
    return {
      across,
      style: {
        [across ? "top" : "left"]: at,
        animationDuration: `${(1.4 + ((i * 53) % 19) / 10).toFixed(1)}s`,
        animationDelay: `${(-((i * 29) % 31) / 10).toFixed(1)}s`,
      } as CSSProperties,
    };
  });

  return (
    <div
      ref={ref}
      aria-hidden
      className={`tv-torch ${tone === "light" ? "tv-torch--light" : ""} ${className}`}
      style={{ "--r": `${radius}px`, "--cell": `${cell}px` } as CSSProperties}
    >
      <div className="tv-torch-glow" />
      <div className="tv-torch-grid" />
      {streaks.map((s, i) => (
        <span key={i} className={s.across ? "tv-sig-x" : "tv-sig-y"} style={s.style} />
      ))}
    </div>
  );
}
