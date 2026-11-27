"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Client logos sourced from comprinno.net (files in /public/images/clients).
// w/h are the files' intrinsic sizes so next/image keeps the aspect ratio.
const CUSTOMERS = [
  { name: "boAt", file: "boat", w: 600, h: 247 },
  { name: "Decathlon", file: "decathlon", w: 600, h: 91 },
  { name: "BlueStone", file: "bluestone", w: 600, h: 112 },
  { name: "Pepperfry", file: "pepperfry", w: 600, h: 128 },
  { name: "DevRev", file: "devrev", w: 600, h: 173 },
  { name: "Classplus", file: "classplus", w: 600, h: 139 },
  { name: "Healthians", file: "healthians", w: 600, h: 189 },
  { name: "MedGenome", file: "medgenome", w: 600, h: 113 },
  { name: "Chalo", file: "chalo", w: 600, h: 143 },
  { name: "Hive Pro", file: "hivepro", w: 600, h: 99 },
  { name: "LightMetrics", file: "lightmetrics", w: 596, h: 168 },
  { name: "Fiery", file: "fiery", w: 328, h: 304 },
  { name: "Carnot", file: "carnot", w: 494, h: 132 },
  { name: "OTPLESS", file: "otpless", w: 536, h: 118 },
  { name: "PXIL", file: "pxil", w: 600, h: 221 },
  { name: "Meraki Labs", file: "merakilabs", w: 600, h: 89 },
  { name: "Ignosis AI", file: "ignosis", w: 600, h: 123 },
  { name: "Loylty Rewardz", file: "loyltyrewardz", w: 436, h: 280 },
  { name: "Humynai", file: "humynai", w: 386, h: 248 },
  { name: "QiCAP.ai", file: "qicap", w: 406, h: 356 },
];

type Customer = (typeof CUSTOMERS)[number];

/** One logo as a white mark on the dark band. */
const Mark = ({ c, className }: { c: Customer; className: string }) => (
  <Image
    src={`/images/clients/${c.file}.webp`}
    alt=""
    width={c.w}
    height={c.h}
    unoptimized
    className={`w-auto max-w-full object-contain [filter:brightness(0)_invert(1)] ${className}`}
  />
);

/*
 * Depth: the front row bends round like a drum — each logo is turned and scaled by how far it is
 * from the centre (biggest and brightest in the middle, turned away and dim at the edges).
 * Behind it a smaller, blurred row drifts slowly the other way, and a teal light glows in the middle.
 */
export function LogoMarquee() {
  const stage = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const box = stage.current;
    const row = front.current;
    if (!box || !row) return;
    let raf = 0;
    const items = Array.from(row.children) as HTMLElement[];
    const frame = () => {
      const b = box.getBoundingClientRect();
      const cx = b.left + b.width / 2;
      const half = b.width / 2;
      const centres = items.map((el) => {
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2;
      });
      items.forEach((el, i) => {
        const n = Math.max(-1, Math.min(1, (centres[i] - cx) / half)); // -1 left edge … 1 right edge
        const c = Math.cos((n * Math.PI) / 2); // 1 at centre, 0 at the edges
        el.style.transform = `perspective(700px) rotateY(${(-n * 42).toFixed(1)}deg) scale(${(0.68 + 0.42 * c).toFixed(3)})`;
        el.style.opacity = (0.2 + 0.8 * c).toFixed(3);
      });
      raf = requestAnimationFrame(frame);
    };
    // only animate while the band is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(box);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-dark py-12 text-white sm:py-16">
      {/* depth for the whole band: light from above, a soft pool of light below, darker edges */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_50%_40%,rgb(76_203_191/0.1),transparent_70%)]" />
        {/* soft teal pool of light on the "floor" under the logos — depth without any lines */}
        <div className="absolute bottom-[-30%] left-1/2 h-[75%] w-[70%] -translate-x-1/2 bg-[radial-gradient(ellipse_closest-side,rgb(76_203_191/0.16),rgb(76_203_191/0.05)_55%,transparent)]" />
        <div className="absolute inset-0 shadow-[inset_0_0_140px_50px_rgb(10_14_20/0.55)]" />
      </div>

      {/* highlighted title */}
      <p className="px-4 text-center text-lg [text-shadow:0_6px_24px_rgb(0_0_0/0.45)] sm:text-2xl">
        Trusted by <strong className="font-bold text-primary">100+ customers</strong> across the globe
      </p>
      <h2 className="sr-only">Customers</h2>
      <ul className="sr-only">
        {CUSTOMERS.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>

      <div aria-hidden className="relative mt-6 sm:mt-8">
        {/* teal light in the middle — outside the masked stage so its soft edges are not cut off */}
        <div className="tv-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-[80%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_closest-side,rgb(76_203_191/0.2),rgb(76_203_191/0.06)_50%,transparent_75%)]" />
      <div
        ref={stage}
        className="relative [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >

        {/* back row: smaller, blurred, dim, drifting the other way */}
        <div className="overflow-hidden">
          <ul className="flex w-max animate-marquee [animation-direction:reverse] [animation-duration:140s]">
            {[...CUSTOMERS, ...CUSTOMERS].reverse().map((c, i) => (
              <li key={i} className="flex h-10 w-28 shrink-0 items-center justify-center px-4 opacity-25 blur-[2px] sm:w-36">
                {/* blur sits on the li: the logo's own filter (white mark) would override it */}
                <Mark c={c} className="max-h-6" />
              </li>
            ))}
          </ul>
        </div>

        {/* front row: bends round like a drum (transforms set per frame above) */}
        <div className="-mt-1 overflow-hidden py-2 sm:mt-0">
          {/* List is duplicated so the -50% scroll loops seamlessly */}
          <ul ref={front} className="flex w-max animate-marquee [animation-duration:80s] hover:[animation-play-state:paused]">
            {[...CUSTOMERS, ...CUSTOMERS].map((c, i) => (
              <li key={i} className="flex h-14 w-36 shrink-0 items-center justify-center px-4 will-change-transform sm:h-16 sm:w-52 sm:px-7">
                <Mark c={c} className="max-h-10 sm:max-h-12" />
              </li>
            ))}
          </ul>
        </div>

      </div>
      </div>
    </section>
  );
}
