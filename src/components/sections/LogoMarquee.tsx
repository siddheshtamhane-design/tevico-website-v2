"use client";

import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";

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
const Mark = ({ c, className, dark }: { c: Customer; className: string; dark?: boolean }) => (
  <Image
    src={`/images/clients/${c.file}.webp`}
    alt=""
    width={c.w}
    height={c.h}
    unoptimized
    className={`w-auto max-w-full object-contain ${dark ? "[filter:grayscale(1)_brightness(0.35)]" : "[filter:brightness(0)_invert(1)]"} ${className}`}
  />
);

/*
 * Depth: the front row bends round like a drum — each logo is turned and scaled by how far it is
 * from the centre (biggest and brightest in the middle, turned away and dim at the edges).
 * Behind it a smaller, blurred row drifts slowly the other way, and a teal light glows in the middle.
 */
export function LogoMarquee({ embedded = false }: { embedded?: boolean }) {
  return (
    <section
      className={`relative isolate overflow-hidden ${embedded ? "text-foreground" : "text-white"} ${
        embedded ? "pb-12 pt-4 sm:pb-16" : "bg-[linear-gradient(to_bottom,#012A3A,#011F2B)] py-12 sm:py-16"
      }`}
    >
      {!embedded && (
        /* depth for the whole band: light from above, a soft pool of light below, darker edges */
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_50%_40%,rgb(76_203_191/0.1),transparent_70%)]" />
          <div className="absolute bottom-[-30%] left-1/2 h-[75%] w-[70%] -translate-x-1/2 bg-[radial-gradient(ellipse_closest-side,rgb(76_203_191/0.16),rgb(76_203_191/0.05)_55%,transparent)]" />
          <div className="absolute inset-0 shadow-[inset_0_0_140px_50px_rgb(10_14_20/0.55)]" />
        </div>
      )}

      {/* highlighted title */}
      <Eyebrow>Customers</Eyebrow>
      <p className={`px-4 text-center text-lg sm:text-2xl ${embedded ? "" : "[text-shadow:0_6px_24px_rgb(0_0_0/0.45)]"}`}>
        Trusted by <strong className="font-bold text-[#0F8076]">100+ customers</strong> across the globe
      </p>
      <h2 className="sr-only">Customers</h2>
      <ul className="sr-only">
        {CUSTOMERS.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>

      {/* one flat row of logos, scrolling; edges fade out */}
      <div aria-hidden className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:mt-8">
        {/* List is duplicated so the -50% scroll loops seamlessly */}
        <ul className="flex w-max animate-marquee [animation-duration:80s] hover:[animation-play-state:paused]">
          {[...CUSTOMERS, ...CUSTOMERS].map((c, i) => (
            <li key={i} className="flex h-14 w-36 shrink-0 items-center justify-center px-4 sm:h-16 sm:w-52 sm:px-7">
              <Mark c={c} dark={embedded} className="max-h-10 sm:max-h-12" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
