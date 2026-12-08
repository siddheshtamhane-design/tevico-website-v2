import { Container } from "@/components/ui/Container";
import { Tear } from "@/components/ui/Tear";

// Dark "Outcomes" band (Tevico dark #1F2937) — same UI as the lo-fi wireframe, lamp in Comprinno blue (#0088F8):
// stat tiles on the left (glow + line texture + top accent), statement card on the right,
// then a row of supporting stats. (Testimonials have their own section: Testimonials.tsx.)
// All figures and quotes are from https://tevi.co (homepage), Nov 2026.

// Headline stats — the four lamp tiles
const STATS = [
  { value: "1,000+", label: "AWS accounts governed" }, // tevi.co "Impact Delivered" counter
  { value: "$10M+", label: "Worth of AWS assets supervised" }, // tevi.co "Impact Delivered" counter
  { value: "~80%", label: "Less manual effort" }, // "Approximately 80% reduction in human effort owing to workflow automation"
  { value: "60%", label: "Avg. cost reduction" }, // "Average of 60% cost reduction based on cost optimization recommendations"
];

// Supporting stats — smaller row under the tiles
const MORE_STATS = [
  { value: "1M+", label: "AWS resources managed", note: "across the accounts Tevico governs" },
  { value: "250+", label: "Security checks", note: "behind one security rating" },
  { value: "100+", label: "Customers", note: "across the globe" },
  { value: "24×7", label: "AWS monitoring", note: "anomalies caught, 365 days a year" },
];

// "The Brains behind" — the team of AWS-certified experts behind Tevico (tevi.co counters)
const TEAM = [
  { value: "200k+", label: "Consulting hours" },
  { value: "750+", label: "Projects completed" },
  { value: "500+", label: "Clients" },
  { value: "98+", label: "Percentile approval" },
];

// Falling signal lines under each lamp: many, slow, spread across the cone (deterministic so SSR matches)
const FALLS = Array.from({ length: 22 }, (_, i) => ({
  x: 4 + ((i * 41) % 92), // % across the cone
  h: 14 + ((i * 7) % 18), // streak length, px
  dur: +(3.2 + ((i * 13) % 25) / 10).toFixed(1), // 3.2–5.6 s: slow
  delay: -+(((i * 17) % 50) / 10).toFixed(1),
  o: +(0.45 + ((i * 11) % 50) / 100).toFixed(2),
}));

export function Outcomes() {
  return (
    <section id="experts" className="relative isolate py-16 text-white sm:py-[72px]">
      <Tear />
      <Container className="flex flex-col gap-8">
        <div className="flex flex-row-reverse flex-wrap items-stretch gap-x-6 gap-y-4">
          {/* statement card */}
          <div className="relative flex min-w-0 flex-[1_1_420px] flex-col items-center justify-center gap-4 overflow-hidden border border-white/12 bg-[radial-gradient(ellipse_80%_70%_at_15%_90%,#2C3746,#19212C_55%,#141B24)] p-7 text-center">
            <span className="border border-warning/50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-warning">
              #1 Cloud Governance Product on AWS Marketplace
            </span>
            <p className="text-[15px] font-semibold leading-snug">Trusted to keep your cloud secure and compliant</p>
            <h2 className="text-balance text-[28px] font-normal leading-tight tracking-[-0.02em]">
              <strong className="font-bold text-[#0088F8]">Outcomes</strong> we own, on every cloud we run.
            </h2>
            {/* the expert team behind the platform */}
            <div className="mt-2 w-full border-t border-white/10 pt-4">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#C3CAD4]">
                The team behind Tevico · AWS-certified experts
              </p>
              {/* numbers share one top line; labels sit under them (justify-end = top, since the column is reversed) */}
              <dl className="mt-3 grid grid-cols-2 items-start gap-x-4 gap-y-4 sm:grid-cols-4">
                {TEAM.map((t) => (
                  <div key={t.label} className="flex flex-col-reverse items-center justify-end gap-0.5 text-center">
                    <dt className="text-[11px] leading-snug text-[#C3CAD4]">{t.label}</dt>
                    <dd className="text-lg font-bold leading-tight">{t.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* stat tiles */}
          <dl className="grid min-w-0 flex-[1.25_1_520px] grid-cols-2 gap-3.5">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="relative flex min-h-[124px] flex-col-reverse items-center justify-center gap-2 overflow-hidden border border-white/10 bg-[#161E29] p-4 text-center"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 bottom-[45%] bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.05)_0_1px,transparent_1px_36px)] [mask-image:linear-gradient(to_bottom,#000,transparent)]"
                />
                {/* lamp in Comprinno blue: the dash is the light source; the cone widens and fades as it falls,
                    so the light disperses over its length, and it lights up slow signal lines raining through it */}
                <span aria-hidden className="tv-lamp pointer-events-none absolute inset-0">
                  {/* wide outer cone: spreads well past the tile, fading with distance (blur on the outer layer softens the clip) */}
                  <span className="absolute left-1/2 top-0 h-full w-[180%] -translate-x-1/2 blur-[18px]">
                    <span className="absolute inset-0 bg-[radial-gradient(ellipse_40%_100%_at_50%_0,rgb(0_136_248/0.30),rgb(0_136_248/0.10)_45%,transparent_85%)] [clip-path:polygon(47%_0,53%_0,100%_100%,0_100%)]" />
                  </span>
                  {/* brighter core */}
                  <span className="absolute left-1/2 top-0 h-full w-[90%] -translate-x-1/2 blur-[12px]">
                    <span className="absolute inset-0 bg-[radial-gradient(ellipse_45%_90%_at_50%_0,rgb(220_238_255/0.32),rgb(120_190_255/0.10)_45%,transparent_78%)] [clip-path:polygon(45%_0,55%_0,90%_100%,10%_100%)]" />
                  </span>
                  {/* falling signal lines, visible only inside the light and fading as it disperses */}
                  <span className="absolute left-1/2 top-0 h-full w-[180%] -translate-x-1/2 [clip-path:polygon(47%_0,53%_0,100%_100%,0_100%)] [mask-image:linear-gradient(to_bottom,#000_10%,rgb(0_0_0/0.5)_60%,transparent)]">
                    {FALLS.map((f, i) => (
                      <span
                        key={i}
                        className="tv-fall"
                        style={{ left: `${f.x}%`, height: f.h, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, opacity: f.o }}
                      />
                    ))}
                  </span>
                  <span className="absolute left-1/2 top-0 h-16 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_255_255/0.45),rgb(0_136_248/0.3)_55%,transparent)]" />
                </span>
                <span
                  aria-hidden
                  className="absolute -top-px left-1/2 -ml-6 h-0.5 w-12 bg-[linear-gradient(90deg,#0088F8,#FFFFFF_50%,#0088F8)] shadow-[0_0_8px_2px_rgb(255_255_255/0.55),0_0_14px_3px_rgb(0_136_248/0.5),0_2px_22px_5px_rgb(0_136_248/0.2)]"
                />
                <dt className="relative text-xs uppercase tracking-[0.06em] text-[#C3CAD4]">{s.label}</dt>
                <dd className="relative text-4xl font-bold leading-none tracking-[-0.04em]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* supporting stats */}
        <dl className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {MORE_STATS.map((s) => (
            <div key={s.label} className="relative flex flex-col gap-1 border border-white/10 bg-[#161E29] px-5 py-4">
              <span aria-hidden className="absolute -top-px left-5 h-0.5 w-6 bg-[#F8B800]" />
              <dd className="text-2xl font-bold tracking-[-0.03em]">{s.value}</dd>
              <dt className="text-xs uppercase tracking-[0.06em] text-[#C3CAD4]">{s.label}</dt>
              <span className="text-xs text-[#8F99A8]">{s.note}</span>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
