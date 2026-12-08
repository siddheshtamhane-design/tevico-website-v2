import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Closing call to action for the internal pages. Styled like the homepage's final CTA: full width, rising out of
 * the white page above and blending without a seam into the footer gradient. Only the wording differs.
 */
export function HiwCta({ talkHref = "/contact" }: { talkHref?: string }) {
  return (
    <section>
      <div className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FCFC_18%,#F0FAF8_40%,#EAF8F5_62%,#E2F6F3_82%,#DBF4F2_100%)] px-5 py-16 text-center text-foreground sm:px-10 sm:py-24">
        <Eyebrow>Get started</Eyebrow>
        <h2 className="text-balance text-3xl font-medium tracking-tight text-[#0B1F26] sm:text-4xl lg:text-5xl">
          Try Tevico with <strong className="font-bold text-secondary">no hidden cost.</strong>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base font-medium text-[#1E2D33] sm:text-lg">
          Create a free account and connect your first cloud account in minutes.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {/* dark text on teal (≈ 9:1) instead of white on teal (≈ 2:1) */}
          <Button href="#" className="!text-[#00141C]">
            Create free account <ArrowRight className="size-4" aria-hidden />
          </Button>
          {/* white with a dark outline: clear on the light green */}
          <Link
            href={talkHref}
            className="inline-flex items-center justify-center gap-2 rounded-tv bg-white px-5 py-3 text-sm font-semibold text-[#0B1F26] ring-1 ring-inset ring-[#0B1F26]/25 transition-colors hover:bg-primary-20"
          >
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
