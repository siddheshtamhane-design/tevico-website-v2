import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

const STEPS = ["Sign up — free plan", "Connect your accounts — read-only", "We take it from there"];

/** Closing call to action: rises out of the white page above and blends, without a seam, into the footer gradient. */
export function FinalCta() {
  return (
    <section>
      {/* full width, end to end, sitting directly on the footer */}
      <div>
        <div className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FCFC_18%,#F0FAF8_40%,#EAF8F5_62%,#E2F6F3_82%,#DBF4F2_100%)] px-5 py-16 text-center text-foreground sm:px-10 sm:py-24">
          <Eyebrow>Get started</Eyebrow>
          <h2 className="text-balance text-3xl font-medium tracking-tight text-[#0B1F26] sm:text-4xl lg:text-5xl">
            Make your cloud <strong className="font-bold text-secondary">our job.</strong>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base font-medium text-[#1E2D33] sm:text-lg">
            Connect your accounts in minutes, free. From there, the outcome is ours to own.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {/* dark text on teal (≈ 9:1) instead of white on teal (≈ 2:1) */}
            <Button href="#" className="!text-[#00141C]">
              Get started <ArrowRight className="size-4" aria-hidden />
            </Button>
            {/* white with a dark outline: clear on the light green */}
            <Link
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-tv bg-white px-5 py-3 text-sm font-semibold text-[#0B1F26] ring-1 ring-inset ring-[#0B1F26]/25 transition-colors hover:bg-primary-20"
            >
              Talk to us
            </Link>
          </div>
          <ol className="mx-auto mt-10 flex w-fit flex-col items-start gap-3 text-left text-sm font-semibold sm:w-auto sm:items-center text-[#0B1F26] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center bg-secondary text-[11px] font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
