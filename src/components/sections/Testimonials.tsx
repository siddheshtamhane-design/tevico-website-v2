"use client";

import { useEffect, useRef } from "react";
import { Tear } from "@/components/ui/Tear";
import { User, Users } from "lucide-react";

/*
 * Testimonials — frosted-glass cards (thin bright edge, soft light falling across the glass, a few
 * specks of dust) on a deep Tevico-teal stage. All cards share one size and sit in a single row that
 * drifts slowly from left to right; hovering any card stops the row so it can be read.
 * Tevico quotes and figures: https://tevi.co (homepage), Nov 2026, trimmed to fit the card.
 * Comprinno engagement quotes: supplied by the Comprinno team, Nov 2026.
 */

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  metrics?: { value: string; label: string }[];
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Tevico helped me enhance security posture and manage cloud expense effectively. I’ve been thoroughly impressed with Tevico’s minimalistic user interface.",
    name: "Ashok Ranadive",
    role: "Co-founder & CEO",
    company: "Enerlly",
    metrics: [
      { value: "$8.5–9k", label: "saved per month" },
      { value: "~80%", label: "effort reduced" },
    ],
  },
  {
    quote:
      "Comprinno’s technical expertise and proactive approach made our Azure-to-AWS migration seamless. Their team took complete ownership, anticipated challenges early, and exceeded our expectations. We couldn’t have asked for a better cloud migration partner.",
    name: "Tharun K & Yaswanth Chinnam",
    role: "CTO",
    company: "CropWings",
  },
  {
    quote:
      "Tevico has saved me lot of time and money. The automated features have saved us valuable time and resources, while the continuous monitoring ensures our AWS infrastructure is optimal.",
    name: "Kamal Aggarwal",
    role: "Co-founder & CEO",
    company: "Autowiz",
    metrics: [
      { value: "$7k+", label: "saved" },
      { value: ">65%", label: "effort reduced" },
    ],
  },
  {
    quote:
      "Comprinno expertly coordinated across multiple organisations for our AWS Bedrock integration. Their ability to manage complex stakeholder dynamics while maintaining delivery quality was impressive, and their collaboration and execution throughout the engagement were outstanding.",
    name: "Naveen Athresh",
    role: "CEO & CPO",
    company: "LiquidMind AI",
  },
  {
    quote:
      "It has been great working with the Comprinno team on our cloud engagement. Their technical delivery, commitment to quality, and proactive communication stood out throughout the project. We look forward to partnering with them again.",
    name: "Sushrut Ikhar",
    role: "Co-founder",
    company: "Matih Labs",
  },
  {
    quote:
      "Comprinno’s dedication and responsiveness throughout our AWS modernisation have been exceptional. The team understands our compliance requirements and consistently goes above and beyond to deliver. They are a reliable, trusted cloud partner we can count on.",
    name: "Prashant Kumar Singh",
    role: "Sr. DevOps Engineer",
    company: "FintechCloud",
  },
];


/** One card: a soft, light Tevico-teal halftone gradient with dark ink text. Fixed width; the row stretches every card to the tallest, so all match. */
function GlassCard({ t }: { t: Testimonial }) {
  return (
    <figure className="tv-quote-card relative isolate flex h-full w-[288px] flex-col overflow-hidden border border-[#0F8076]/15 p-5 text-[#0B1F26] sm:w-[360px] sm:p-6">
      <p className="text-xs font-bold text-[#0F8076]">{t.company}</p>
      <blockquote className="mt-3 flex-1 text-sm font-medium leading-relaxed text-[#1E2D33]">“{t.quote}”</blockquote>

      {t.metrics && (
        <div className="mt-4 flex gap-6 border-t border-[#0F8076]/15 pt-3">
          {t.metrics.map((m) => (
            <span key={m.label} className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#0F8076]">{m.value}</span>
              <span className="text-[11px] text-[#1E2D33]/70">{m.label}</span>
            </span>
          ))}
        </div>
      )}

      <figcaption className="mt-4 flex items-center gap-3">
        {/* person icon (two people when the quote is from two people); TODO: swap for customer photos */}
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#0F8076]/30 bg-white/70 text-[#0F8076]"
        >
          {t.name.includes("&") ? <Users className="size-4" /> : <User className="size-4" />}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-sm font-bold leading-tight text-[#0B1F26]">{t.name}</span>
          <span className="text-xs text-[#1E2D33]/75">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="relative isolate mt-10 overflow-hidden pb-16 pt-24 text-white sm:mt-14 sm:pb-20 sm:pt-32">
      <Tear />
      <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary">Testimonials</p>
        <h2 className="text-balance text-3xl font-normal leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
          Customers, <strong className="font-bold text-secondary">in their words.</strong>
        </h2>
      </div>

      {/* one row drifting left → right; hover to pause, or grab and drag it either way */}
      <TestimonialRow />
    </section>
  );
}

/** The drifting row: auto-scrolls slowly to the right, pauses on hover, and can be dragged both ways. */
function TestimonialRow() {
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPEED = 20; // px per second, left → right
    let offset = 0; // how far the row has moved right, wrapped to one copy's width
    let hover = false;
    let drag: { x: number; id: number } | null = null;
    let velocity = 0; // carried after a drag, easing out
    let raf = 0;
    let last = 0;

    const half = () => el.scrollWidth / 2;
    const paint = () => {
      const w = half();
      offset = ((offset % w) + w) % w;
      el.style.transform = `translateX(${offset - w}px)`;
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      if (!drag) {
        if (Math.abs(velocity) > 5) {
          offset += velocity * dt;
          velocity *= Math.pow(0.04, dt); // glide to a stop
        } else if (!hover && !reduce) offset += SPEED * dt;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, id: e.pointerId };
      velocity = 0;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      offset += dx;
      velocity = dx * 60; // px/s, for the glide after release
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      el.style.cursor = "";
    };
    const enter = () => (hover = true);
    const leave = () => (hover = false);

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    paint();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        ref={track}
        className="flex w-max cursor-grab touch-pan-y select-none items-stretch [&_*]:select-none"
        aria-label="Customer testimonials (drag to scroll)"
      >
        {/* the list is doubled so the loop is seamless; the copy is hidden from screen readers */}
        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
          <li key={i} className="shrink-0 px-2.5" aria-hidden={i >= TESTIMONIALS.length || undefined}>
            <GlassCard t={t} />
          </li>
        ))}
      </ul>
    </div>
  );
}
