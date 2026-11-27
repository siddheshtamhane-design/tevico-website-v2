"use client";

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Lock, Plus, RotateCw, X } from "lucide-react";
import { LibraryMockup, WelcomeMockup, WorkspaceMockup } from "@/components/mockups/AppMockups";

/*
 * Hero: one web-browser window (square corners, 16:10 page) showing the Tevico app. The window stays
 * put (floating very gently). Each use case stays long enough to read; then the old page fades away
 * and the next page assembles tile by tile — square tiles on an invisible grid settle into place in a
 * soft diagonal sweep, each one lining up with its neighbours, until the screen is whole. The caption
 * names the use case.
 */
const SHOW_MS = 6000; // each use case stays this long, so it can be read
const BUILD_MS = 2100; // old page fade + tile build (see .tv-fade-out / .tv-tile in globals.css)

// the tile build: an invisible 24 × 14 grid of tiles covers the new page and clears tile by tile
// (diagonal sweep from the top left, with a little scatter), so the page assembles piece by piece
const TILE_COLS = 24;
const TILE_ROWS = 14;
const TILES = (() => {
  let seed = 3;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: TILE_COLS * TILE_ROWS }, (_, i) => {
    const c = i % TILE_COLS;
    const r = Math.floor(i / TILE_COLS);
    return +(0.4 + ((c / TILE_COLS) * 0.6 + (r / TILE_ROWS) * 0.4) * 0.95 + rand() * 0.3).toFixed(3);
  });
})();

function TileBuild() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 grid"
      style={{ gridTemplateColumns: `repeat(${TILE_COLS}, 1fr)`, gridTemplateRows: `repeat(${TILE_ROWS}, 1fr)` }}
    >
      {TILES.map((delay, i) => (
        <span key={i} className="tv-tile" style={{ animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}

// the app is laid out at this desktop-ish size, then scaled to the window's width
const CANVAS_W = 712;
const CANVAS_H = 400; // 16:9 widescreen
// phones: a narrower 4:3 page, so the app is shrunk less and its text stays readable
const NARROW_AT = 520; // window width (px) below which the phone layout is used
const PHONE_W = 440;
const PHONE_H = 330;

/** A browser window: tab strip, address bar, then the page. The frame is frosted glass; the page is solid. */
type Layer = { key: string; node: ReactNode; className?: string };
function BrowserScreen({ path, tab, layers, overlay }: { path: string; tab: string; layers: Layer[]; overlay?: ReactNode }) {
  const screen = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(CANVAS_W);

  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const narrow = width < NARROW_AT;
  const cw = narrow ? PHONE_W : CANVAS_W;
  const ch = narrow ? PHONE_H : CANVAS_H;

  return (
    <div className="overflow-hidden bg-white/45 ring-1 ring-white/80 backdrop-blur-xl backdrop-saturate-150">
      {/* tab strip: window controls + the open tab */}
      <div className="flex h-8 items-end gap-3 px-3">
        <span className="mb-2.5 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-danger" />
          <span className="size-2.5 rounded-full bg-warning" />
          <span className="size-2.5 rounded-full bg-success" />
        </span>
        <span className="flex h-6 min-w-0 max-w-[45%] items-center gap-1.5 bg-white px-3 text-[11px] font-medium text-foreground">
          <span className="flex size-3 shrink-0 items-center justify-center bg-primary text-[8px] font-bold leading-none text-white">t</span>
          <span className="truncate">{tab}</span>
          <X className="ml-1 size-3 shrink-0 text-muted" />
        </span>
        <Plus className="mb-1.5 size-3.5 text-muted" />
      </div>
      {/* toolbar: back / forward / reload + address bar */}
      <div className="flex h-9 items-center gap-2.5 border-b border-border bg-white px-3 text-muted">
        <ArrowLeft className="size-3.5" />
        <ArrowRight className="size-3.5 opacity-50" />
        <RotateCw className="size-3.5" />
        <span className="flex h-6 min-w-0 flex-1 items-center gap-1.5 bg-surface px-2.5 text-[11px]">
          <Lock className="size-3 shrink-0 text-success" />
          <span className="truncate">
            <span className="text-foreground">app.tevi.co</span>/{path}
          </span>
        </span>
        <span className="size-5 shrink-0 rounded-full bg-primary-20 ring-1 ring-primary-50" />
      </div>
      {/* the page, 16:10 */}
      <div ref={screen} className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${cw} / ${ch}` }}>
        {/* new page underneath, the tile cover over it, the old page on top fading away */}
        {layers.map((l) => (
          <div key={l.key} className={`absolute inset-0 bg-white ${l.className ?? ""}`}>
            <div
              className="absolute left-0 top-0 origin-top-left [&>div]:flex [&>div]:h-full [&>div]:flex-col [&>div]:shadow-none [&>div>div:last-child]:flex-1"
              style={{ width: cw, height: ch, transform: `scale(${width / cw})` }}
            >
              {l.node}
            </div>
          </div>
        ))}
        {overlay}
      </div>
    </div>
  );
}

const USE_CASES: { title: string; path: string; tab: string; Screen: ComponentType }[] = [
  { title: "Autopilot for every AWS account", path: "workspace", tab: "Workspace overview · Tevico", Screen: WorkspaceMockup },
  { title: "Connect your cloud in minutes", path: "home", tab: "Welcome · Tevico", Screen: WelcomeMockup },
  { title: "Automate fixes from the Actions Library", path: "library", tab: "Library · Tevico", Screen: LibraryMockup },
];

export function HeroScreens() {
  const [shown, setShown] = useState(0);
  const [prev, setPrev] = useState<number | null>(null); // page fading out
  const [wipe, setWipe] = useState(0); // bumps each change so the fades restart

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let done: ReturnType<typeof setTimeout>;
    const t = setInterval(() => {
      setShown((s) => {
        setPrev(s);
        return (s + 1) % USE_CASES.length;
      });
      setWipe((w) => w + 1);
      clearTimeout(done);
      done = setTimeout(() => setPrev(null), BUILD_MS);
    }, SHOW_MS);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, []);

  const { title, path, tab, Screen } = USE_CASES[shown];
  const Prev = prev === null ? null : USE_CASES[prev].Screen;
  const layers = [
    { key: `new-${wipe}`, node: <Screen /> },
    ...(Prev ? [{ key: `old-${wipe}`, node: <Prev />, className: "tv-fade-out z-30" }] : []),
  ];

  return (
    <div className="tv-float-soft tv-hero-screen relative z-10 mx-auto">
      {/* teal glow under the window */}
      <div aria-hidden className="tv-glow pointer-events-none absolute -inset-x-[12%] -bottom-[10%] top-[35%] -z-10 bg-[radial-gradient(ellipse_closest-side,rgb(76_203_191/0.45),rgb(76_203_191/0.15)_55%,transparent)] blur-2xl" />
      <div aria-hidden className="shadow-[0_0_0_1px_var(--primary-50),0_30px_70px_-20px_rgb(76_203_191/0.6)]">
        <BrowserScreen path={path} tab={tab} layers={layers} overlay={Prev ? <TileBuild key={wipe} /> : null} />
      </div>
      {/* the use case on show */}
      <div className="mt-5 flex flex-col items-center gap-2.5">
        <p key={title} className="animate-fade-up text-sm font-semibold text-secondary" aria-live="polite">
          {title}
        </p>
        <div aria-hidden className="flex gap-2">
          {USE_CASES.map((u, i) => (
            <span key={u.title} className={`h-1 transition-all duration-300 ${i === shown ? "w-6 bg-primary" : "w-2 bg-primary-50"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
