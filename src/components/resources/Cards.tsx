import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

/*
 * Resource cards (case studies, blogs), in the homepage card language: tv-card + tv-pillar hover (lift +
 * teal shockwave), a matte illustrated header with a teal → Comprinno-blue wash, icon pop on hover.
 * TODO: swap the illustrated headers for real cover images when they exist.
 */

function Art({ Icon, art, className = "" }: { Icon: LucideIcon; art?: ReactNode; className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_90%_110%_at_0%_100%,rgb(76_203_191/0.35),rgb(0_136_248/0.08)_55%,transparent_80%),linear-gradient(135deg,#F3FAF9,#EEF6FB)] ${className}`}
    >
      {/* faint grid for depth */}
      <span className="absolute inset-0 bg-[linear-gradient(rgb(76_203_191/0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(76_203_191/0.12)_1px,transparent_1px)] bg-[size:24px_24px]" />
      {art ? (
        <div className="tv-ico-pop relative h-full w-full p-3">{art}</div>
      ) : (
        <span className="relative flex size-16 items-center justify-center bg-primary text-white shadow-[0_6px_0_#0E766C]">
          <Icon className="tv-ico-pop size-8" strokeWidth={1.6} />
        </span>
      )}
    </div>
  );
}

export function FeaturedCard({ kicker, title, body, cta, href = "#", Icon, art }: { kicker: string; title: string; body?: ReactNode; cta: string; href?: string; Icon: LucideIcon; art?: ReactNode }) {
  return (
    <article className="tv-card tv-pillar tv-pillar-loop grid overflow-hidden md:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-center p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">{kicker}</p>
        <h2 className="mt-3 text-balance text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
        {body && <p className="mt-3 text-[15px] text-foreground/75">{body}</p>}
        <Link href={href} className="tv-ico-hover mt-6 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-secondary hover:underline">
          {cta} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <Art Icon={Icon} art={art} className="min-h-56 md:min-h-full" />
    </article>
  );
}

export function ResourceCard({ kicker, title, body, href = "#", Icon, art }: { kicker: string; title: string; body?: string; href?: string; Icon: LucideIcon; art?: ReactNode }) {
  return (
    <article className="tv-card tv-pillar tv-pillar-loop flex flex-col overflow-hidden">
      <Art Icon={Icon} art={art} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">{kicker}</p>
        <h3 className="mt-2 text-base font-bold leading-snug">{title}</h3>
        {body && <p className="mt-2 text-sm text-foreground/75">{body}</p>}
        <Link href={href} className="tv-ico-hover mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-3 text-sm font-semibold text-secondary hover:underline">
          Read <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

/** "Get new guides by email": closing band styled like the homepage's final CTA, blending into the footer. */
export function GuidesSignup() {
  return (
    <section>
      <div className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FCFC_18%,#F0FAF8_40%,#EAF8F5_62%,#E2F6F3_82%,#DBF4F2_100%)] px-5 py-16 text-center text-foreground sm:px-10 sm:py-24">
        <Eyebrow>Newsletter</Eyebrow>
        <h2 className="text-balance text-3xl font-medium tracking-tight text-[#0B1F26] sm:text-4xl lg:text-5xl">
          Get new guides <strong className="font-bold text-secondary">by email.</strong>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base font-medium text-[#1E2D33] sm:text-lg">One short email a month. No spam.</p>
        <form className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row" action="#">
          <label htmlFor="guides-email" className="sr-only">
            Work email
          </label>
          {/* TODO: connect to the newsletter provider */}
          <input
            id="guides-email"
            type="email"
            required
            placeholder="Work email"
            className="min-h-12 min-w-0 flex-1 border border-[#00303D]/25 bg-white px-3.5 text-sm outline-none placeholder:text-muted focus:border-secondary"
          />
          {/* dark text on teal (≈ 9:1), as on the homepage CTA */}
          <button type="submit" className="tv-btn min-h-12 rounded-tv bg-primary px-6 text-sm font-semibold text-[#00141C]">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
