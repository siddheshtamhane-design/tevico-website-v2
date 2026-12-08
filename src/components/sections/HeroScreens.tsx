"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_SCENES, SCENE_H, SCENE_W } from "@/components/mockups/HeroScenes";

/*
 * Hero visual: a title and subtitle, then a picture with no words. Each picture forms out of small particles
 * that stream in from both sides and settle into its shapes, then merge into the soft, matte, gradient-filled
 * forms as they fill in, leaving one whole picture that breathes. When the scene ends the forms fade and the particles stream out the far side, and the next scene's
 * particles arrive. Colours: ≈80% Tevico teal, ≈20% Comprinno blue.
 */
const SHOW_MS = 7200; // one scene, start to finish
const ARRIVE_MS = 1150; // each particle's flight in
const SPREAD_MS = 600; // particles set off over this window
const FORM_AT = 1100; // the filled forms start glowing in…
const FORM_MS = 800; // …over this long
const LEAVE_MS = 1000; // at the end: forms fade, particles stream away
const N = 620; // particles per scene

type P = { sx: number; sy: number; tx: number; ty: number; ex: number; ey: number; d: number; r: number; c: string; ph: number };
const COLORS = ["#4CCBBF", "#4CCBBF", "#3DBFB2", "#7FDCD2", "#3B9CF0"]; // 80% teal, 20% blue

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeIn = (x: number) => x * x * x;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

/** Points inside a scene's shapes (where its pixels are drawn), sampled at random. */
function targetsFor(i: number): [number, number][] {
  const c = document.createElement("canvas");
  c.width = SCENE_W;
  c.height = SCENE_H;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  HERO_SCENES[i].draw(g, 0);
  const data = g.getImageData(0, 0, SCENE_W, SCENE_H).data;
  const pts: [number, number][] = [];
  for (let y = 0; y < SCENE_H; y += 2)
    for (let x = 0; x < SCENE_W; x += 2) if (data[(y * SCENE_W + x) * 4 + 3] > 90) pts.push([x, y]);
  const out: [number, number][] = [];
  for (let k = 0; k < N && pts.length; k++) out.push(pts[Math.floor(Math.random() * pts.length)]);
  return out;
}

function particlesFor(i: number, cache: Map<number, [number, number][]>): P[] {
  if (!cache.has(i)) cache.set(i, targetsFor(i));
  return cache.get(i)!.map(([tx, ty]) => {
    const fromLeft = Math.random() < 0.5;
    return {
      sx: fromLeft ? -30 - Math.random() * 140 : SCENE_W + 30 + Math.random() * 140,
      sy: ty + (Math.random() - 0.5) * 180,
      tx,
      ty,
      ex: fromLeft ? SCENE_W + 40 + Math.random() * 140 : -40 - Math.random() * 140, // leave by the far side
      ey: ty + (Math.random() - 0.5) * 140,
      d: Math.random() * SPREAD_MS,
      r: 0.9 + Math.random() * 1.3,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      ph: Math.random() * Math.PI * 2,
    };
  });
}

export function HeroScreens() {
  const [idx, setIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off = document.createElement("canvas"); // the scene's filled forms, drawn here, then composited (glow + crisp)
    const og = off.getContext("2d")!;
    const cache = new Map<number, [number, number][]>();
    let k = 1, dpr = 1;
    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      k = canvas.clientWidth / SCENE_W;
      canvas.width = off.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = off.height = Math.round(canvas.clientHeight * dpr);
    };
    fit();

    let scene = 0;
    let parts = reduce ? [] : particlesFor(0, cache);
    let start = performance.now();
    let raf = 0;
    let running = false;

    const draw = (now: number) => {
      let e = now - start;
      if (!reduce && e >= SHOW_MS) {
        scene = (scene + 1) % HERO_SCENES.length;
        setIdx(scene);
        parts = particlesFor(scene, cache);
        start = now;
        e = 0;
      }
      const leaveAt = SHOW_MS - LEAVE_MS;
      const formA = reduce ? 1 : clamp((e - FORM_AT) / FORM_MS) * (1 - clamp((e - leaveAt) / 450));
      // title + subtitle fade with the picture
      if (textRef.current) textRef.current.style.opacity = String(reduce ? 1 : clamp(e / 500) * (1 - clamp((e - leaveAt) / 350)));

      const t = now / 1000;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (formA > 0) {
        og.setTransform(1, 0, 0, 1, 0, 0);
        og.clearRect(0, 0, off.width, off.height);
        og.setTransform(k * dpr, 0, 0, k * dpr, 0, 0);
        HERO_SCENES[scene].draw(og, t);
        // a faint diffused halo, then the forms themselves with softened edges (matte, no shine)
        ctx.globalAlpha = formA * 0.22;
        ctx.filter = `blur(${22 * k * dpr}px)`;
        ctx.drawImage(off, 0, 0);
        ctx.globalAlpha = formA;
        ctx.filter = `blur(${0.8 * k * dpr}px)`;
        ctx.drawImage(off, 0, 0);
        ctx.filter = "none";
        ctx.globalAlpha = 1;
      }
      // the particles
      ctx.setTransform(k * dpr, 0, 0, k * dpr, 0, 0);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        let x: number, y: number, a: number;
        if (e < leaveAt) {
          const q = easeOut(clamp((e - p.d) / ARRIVE_MS));
          x = p.sx + (p.tx - p.sx) * q + Math.sin(t * 1.6 + p.ph) * 0.8 * q;
          y = p.sy + (p.ty - p.sy) * q + Math.cos(t * 1.3 + p.ph) * 0.8 * q;
          a = e < p.d ? 0 : 0.9 * Math.pow(1 - formA, 1.5); // they merge into the form as it fills in, then vanish
        } else {
          const q = easeIn(clamp((e - leaveAt - p.d * 0.4) / (LEAVE_MS * 0.75)));
          x = p.tx + (p.ex - p.tx) * q;
          y = p.ty + (p.ey - p.ty) * q;
          a = 0.85 * clamp((e - leaveAt) / 300) * (1 - q * 0.6); // the form dissolves back into particles
        }
        if (a <= 0) continue;
        ctx.globalAlpha = a;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => {
      fit();
      if (reduce || !running) draw(performance.now());
    });
    ro.observe(canvas);
    if (reduce) {
      draw(performance.now());
      return () => ro.disconnect();
    }
    // run only while on screen; resume the scene where it was
    let pausedAt = 0;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !running) {
        if (pausedAt) start += performance.now() - pausedAt;
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!en.isIntersecting && running) {
        running = false;
        pausedAt = performance.now();
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const scene = HERO_SCENES[idx];
  return (
    <div className="tv-hero-screen relative z-10 mx-auto">
      <div ref={textRef} className="flex min-h-[64px] flex-col items-center px-4 text-center" aria-live="polite">
        <p className="text-xl font-bold leading-tight text-secondary sm:text-[22px]">{scene.title}</p>
        <p className="mt-1 max-w-[560px] text-[13px] font-medium leading-snug text-[#1E2D33]/80 sm:text-[13.5px]">{scene.caption}</p>
      </div>
      <canvas ref={canvasRef} aria-hidden className="mt-2 block w-full" style={{ aspectRatio: `${SCENE_W} / ${SCENE_H}` }} />
    </div>
  );
}
