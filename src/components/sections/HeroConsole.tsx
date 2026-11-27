"use client";

import { useEffect, useState } from "react";

/*
 * Lo-fi product console for the hero — ported from the wireframe.
 * The screen shows an assessment at work: findings → fixes → re-assessed.
 * Phases: 0 idle · 1 →row1 · 2 click · 3 running · 4 resolved · 5 →row2 · 6 click · 7 running · 8 resolved
 *         · 9 →row3 · 10 click · 11 running · 12 resolved · 13 re-assessed · 14 reset
 */
const DURS = [800, 900, 300, 900, 500, 800, 300, 800, 400, 800, 300, 800, 500, 3200, 800];

const ROWS = [
  { a: "72%", b: "44%", hollow: false, run: 3, done: 4, prog: "0.8s" },
  { a: "58%", b: "36%", hollow: false, run: 7, done: 8, prog: "0.7s" },
  { a: "66%", b: "40%", hollow: true, run: 11, done: 12, prog: "0.7s" },
];

const Bar = ({ w, h = 6, c = "bg-[#E2E2E2]", className = "" }: { w: string; h?: number; c?: string; className?: string }) => (
  <span className={`block ${c} ${className}`} style={{ width: w, height: h }} />
);

export function HeroConsole() {
  const [p, setP] = useState(0);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    // reduced motion: show the finished, re-assessed state and stay there
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t = setTimeout(() => setP(13), 0);
      return () => clearTimeout(t);
    }
    const step = (i: number) => {
      setP(i);
      t = setTimeout(() => step((i + 1) % DURS.length), DURS[i]);
    };
    t = setTimeout(() => step(0), 0);
    return () => clearTimeout(t);
  }, []);

  const done = ROWS.map((r) => p >= r.done && p <= 13);
  const open = 3 - done.filter(Boolean).length;
  const high = 2 - (done[0] ? 1 : 0) - (done[1] ? 1 : 0);
  const stat = [
    ["8%", "26%", "44%", "62%"][open],
    ["8%", "30%", "52%"][high],
    done[1] ? "82%" : done[0] ? "66%" : "50%",
    done[2] ? "86%" : "58%",
  ];
  // activity feed lines appear newest-first as the work happens
  const feed = [
    { on: p === 13, w: "70%", c: "bg-[#8A8A8A]" },
    { on: done[2], w: "58%" },
    { on: p >= 11 && p <= 13, w: "64%" },
    { on: done[1], w: "52%" },
    { on: p >= 7 && p <= 13, w: "60%" },
    { on: done[0], w: "48%" },
    { on: p >= 3 && p <= 13, w: "66%" },
  ];
  const goal = p === 13;

  return (
    <div
      aria-hidden
      className="relative overflow-hidden border border-[#E2E2E2] bg-white text-left text-[13px] leading-snug text-foreground shadow-[0_24px_60px_-28px_rgb(0_0_0/0.28)]"
    >
      {/* window bar */}
      <div className="flex h-[34px] items-center gap-1.5 border-b border-[#E6E6E6] bg-[#FAFAFA] px-3.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[9px] rounded-full bg-[#D0D0D0]" />
        ))}
        <Bar w="220px" h={14} c="bg-[#EEEEEE]" className="ml-3 max-w-[40%]" />
        <Bar w="90px" h={8} c="bg-[#E6E6E6]" className="ml-auto hidden sm:block" />
      </div>

      {/* stats strip — bars grow as findings are fixed */}
      <div className="grid h-16 grid-cols-2 border-b border-[#E6E6E6] sm:grid-cols-4">
        {stat.map((w, i) => (
          <div
            key={i}
            className={`flex flex-col justify-center gap-[9px] px-4 py-2.5 ${i < 3 ? "border-r border-[#EEEEEE]" : ""} ${i > 1 ? "hidden sm:flex" : ""}`}
          >
            <Bar w="46%" />
            <span className="block h-3 bg-foreground transition-[width] duration-500" style={{ width: w }} />
          </div>
        ))}
      </div>

      <div className="flex h-[260px]">
        {/* findings */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-8 items-center justify-between gap-3 border-b border-[#E6E6E6] bg-[#FAFAFA] px-4">
            <Bar w="64px" h={8} c="bg-[#BDBDBD]" />
            <Bar w="120px" />
          </div>
          {ROWS.map((r, i) => {
            const isRun = p === r.run;
            const isDone = done[i];
            const state = isDone ? "done" : isRun ? "run" : "open";
            return (
              <div key={i} className="grid h-14 border-b border-[#EEEEEE]">
                <div
                  key={state}
                  className="tv-in grid grid-cols-[52px_minmax(0,1fr)_92px] items-center gap-3 px-4"
                >
                  <span
                    className={`h-3.5 w-[34px] justify-self-start ${
                      isDone
                        ? "border-[1.5px] border-[#E2E2E2] bg-white"
                        : r.hollow
                          ? "border-[1.5px] border-[#8A8A8A] bg-white"
                          : "bg-foreground"
                    }`}
                  />
                  <span className="flex min-w-0 flex-col gap-[7px]">
                    <Bar w={r.a} h={8} c={isDone ? "bg-[#E6E6E6]" : "bg-[#CFCFCF]"} />
                    {isRun ? (
                      <Bar w="38%" c="bg-[#E6E6E6]" className="tv-live" />
                    ) : (
                      <Bar w={r.b} c={isDone ? "bg-[#EEEEEE]" : "bg-[#E6E6E6]"} />
                    )}
                  </span>
                  {isDone ? (
                    <span className="flex size-[22px] items-center justify-center justify-self-center rounded-full bg-foreground text-[11px] font-bold text-white">
                      ✓
                    </span>
                  ) : isRun ? (
                    <span className="h-1.5 overflow-hidden bg-[#EEEEEE]">
                      <span className="tv-prog block h-1.5 bg-foreground" style={{ animationDuration: r.prog }} />
                    </span>
                  ) : (
                    <span className="flex h-[30px] items-center justify-center bg-foreground">
                      <span className="h-1 w-11 bg-white/70" />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
          {/* goal strip: turns solid once the account is re-assessed */}
          <div className="mx-4 mt-3 grid h-10">
            {goal ? (
              <div key="goal" className="tv-in flex items-center gap-2.5 bg-foreground px-3">
                <span className="flex size-[22px] flex-none items-center justify-center rounded-full bg-white text-[11px] font-bold text-foreground">
                  ✓
                </span>
                <Bar w="46%" h={7} c="bg-white/75" />
                <span className="ml-auto h-5 w-[72px] border border-white/80" />
              </div>
            ) : (
              <div key="todo" className="tv-in flex items-center gap-2.5 border border-[#DDDDDD] px-3">
                <span className="h-[22px] flex-[0_0_22px] rounded-full border border-dashed border-[#A3A3A3]" />
                <Bar w="52%" h={7} />
                <span className="ml-auto h-[7px] w-[70px] bg-[#CFCFCF]" />
              </div>
            )}
          </div>
        </div>

        {/* activity feed (hidden on phones, as in the wireframe) */}
        <div className="hidden w-[300px] flex-none flex-col overflow-hidden border-l border-[#E6E6E6] bg-[#FCFCFC] sm:flex">
          <div className="flex h-8 items-center justify-between border-b border-[#E6E6E6] bg-[#FAFAFA] px-3.5">
            <Bar w="56px" h={8} c="bg-[#BDBDBD]" />
            <span className="tv-live size-1.5 rounded-full bg-foreground" style={{ animationDuration: "1.6s" }} />
          </div>
          {feed
            .filter((f) => f.on)
            .map((f) => (
              <span key={f.w} className="tv-in flex h-[26px] items-center border-b border-[#EEEEEE] px-3.5">
                <Bar w={f.w} c={f.c ?? "bg-[#D4D4D4]"} />
              </span>
            ))}
          {["54%", "62%", "50%"].map((w) => (
            <span key={`base-${w}`} className="flex h-[26px] items-center border-b border-[#EEEEEE] px-3.5">
              <Bar w={w} c="bg-[#E6E6E6]" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
