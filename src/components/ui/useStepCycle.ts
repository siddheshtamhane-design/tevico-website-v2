"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Steps that light up one by one: step 0 is highlighted, a line runs on to step 1 (`reach`), which then lights
 * up (`active`), and so on; after the last it starts again. Runs only while `ref` is on screen. With reduced
 * motion every step shows as active (-1) and the line is full.
 */
export function useStepCycle(count: number, ref: RefObject<Element | null>, holdMs = 2600, travelMs = 900) {
  const [active, setActive] = useState(0);
  const [reach, setReach] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => {
        setActive(-1);
        setReach(count - 1);
      });
      return () => cancelAnimationFrame(id);
    }
    let timers: number[] = [];
    let step = 0;
    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    const tick = () => {
      const next = (step + 1) % count;
      setReach(next); // the line runs on (or snaps back to the start)
      timers.push(
        window.setTimeout(
          () => {
            step = next;
            setActive(next);
            timers.push(window.setTimeout(tick, holdMs));
          },
          next === 0 ? 350 : travelMs,
        ),
      );
    };
    const io = new IntersectionObserver(
      ([en]) => {
        clear();
        if (en.isIntersecting) timers.push(window.setTimeout(tick, holdMs));
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, [count, ref, holdMs, travelMs]);

  return { active, reach };
}
