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

// faint specks on the glass (positions in %)
const SPECKS = [
  [12, 18], [78, 9], [64, 34], [28, 52], [88, 61], [44, 79], [8, 86], [71, 90],
];

/** One glass card. Fixed width; the row stretches every card to the tallest, so all match. */
function GlassCard({ t }: { t: Testimonial }) {
  return (
    <figure className="relative isolate flex h-full w-[288px] flex-col overflow-hidden border border-white/20 bg-[linear-gradient(160deg,rgb(255_255_255/0.09),rgb(255_255_255/0.02)_45%,rgb(255_255_255/0.05))] p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.12)] sm:w-[360px] sm:p-6">
      {/* light falling across the glass from the lower right */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-1/3 -right-1/4 -z-10 h-[120%] w-[70%] rotate-[32deg] bg-[linear-gradient(to_top,rgb(165_228_222/0.22),rgb(165_228_222/0.06)_60%,transparent)] blur-3xl"
      />
      {SPECKS.map(([x, y], i) => (
        <span key={i} aria-hidden className="absolute -z-10 size-0.5 rounded-full bg-white/25" style={{ left: `${x}%`, top: `${y}%` }} />
      ))}

      <p className="text-xs font-semibold text-primary">{t.company}</p>
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-white/85">“{t.quote}”</blockquote>

      {t.metrics && (
        <div className="mt-4 flex gap-6 border-t border-white/10 pt-3">
          {t.metrics.map((m) => (
            <span key={m.label} className="flex flex-col">
              <span className="text-xl font-semibold tracking-tight text-primary">{m.value}</span>
              <span className="text-[11px] text-white/60">{m.label}</span>
            </span>
          ))}
        </div>
      )}

      <figcaption className="mt-4 flex items-center gap-3">
        {/* person icon (two people when the quote is from two people); TODO: swap for customer photos */}
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 text-primary shadow-[0_0_18px_rgb(76_203_191/0.25)]"
        >
          {t.name.includes("&") ? <Users className="size-4" /> : <User className="size-4" />}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-sm font-bold leading-tight">{t.name}</span>
          <span className="text-xs text-white/65">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,#03607F,#024C66_45%,#01384B)] py-16 text-white sm:py-20">
      {/* soft teal light behind the cards */}
      <div
        aria-hidden
        className="tv-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_closest-side,rgb(76_203_191/0.18),transparent)]"
      />
      <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Testimonials</p>
        <h2 className="text-balance text-3xl font-normal leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
          Customers, <strong className="font-bold text-primary">in their words.</strong>
        </h2>
      </div>

      {/* one row, drifting left → right; hovering any card stops it (reduced motion: scroll by hand) */}
      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto">
        <ul className="flex w-max animate-marquee items-stretch [animation-direction:reverse] [animation-duration:110s] hover:[animation-play-state:paused]">
          {/* the list is doubled so the loop is seamless; the copy is hidden from screen readers */}
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <li key={i} className="shrink-0 px-2.5" aria-hidden={i >= TESTIMONIALS.length || undefined}>
              <GlassCard t={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
