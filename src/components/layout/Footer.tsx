import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "./NewsletterForm";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "How it works?", href: "/how-it-works" },
  { label: "Solutions", href: "#" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources/case-studies" },
  { label: "Contact us", href: "/contact" },
];

const LINKEDIN_URL = "https://www.linkedin.com/showcase/tevico/home/";

function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/*
 * Footer gradient, Tevico palette only. It continues the closing "Make your cloud our job." band, which fades
 * from #EEF9F6 into primary-20 (#DBF4F2) at its bottom edge, so the two read as one block with no cut:
 * primary-20 → primary-50 → primary teal → deep teal → secondary (#024C66) → Tevico dark (#1F2937) at the very
 * bottom, as one evenly sampled, spline-smoothed ramp over the bottom 400px (no banding where stops meet). The dark part is pinned to the bottom ~130px so the links and form always sit on light/mid teal
 * (dark ink); only the copyright row sits on the dark floor (white text).
 */
const FOOTER_BG = `linear-gradient(180deg,
  #DBF4F2 0%,
  #DBF4F2 calc(100% - 400px),
  #D5F2F0 calc(100% - 380px),
  #CFF1ED calc(100% - 360px),
  #CAEFEB calc(100% - 340px),
  #C4EDE9 calc(100% - 320px),
  #BCEBE6 calc(100% - 300px),
  #B4E9E3 calc(100% - 280px),
  #AAE6DF calc(100% - 260px),
  #9EE3DB calc(100% - 240px),
  #90E0D7 calc(100% - 220px),
  #82DCD2 calc(100% - 200px),
  #74D7CC calc(100% - 180px),
  #65D2C5 calc(100% - 160px),
  #55CDBE calc(100% - 140px),
  #44C4B5 calc(100% - 120px),
  #33B5AD calc(100% - 100px),
  #209DA5 calc(100% - 80px),
  #118196 calc(100% - 60px),
  #065F7B calc(100% - 40px),
  #09415B calc(100% - 20px),
  #1F2937 100%)`;

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden pt-14 text-sm text-[#00303D]" style={{ background: FOOTER_BG }}>
      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-64 text-sm font-medium">Your Ops. Our outcome.</p>
            <a
              href="https://comprinno.net"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2.5 text-xs font-medium transition hover:-translate-y-0.5"
            >
              A product of
              {/* the logo file has a white background baked in; multiply drops it onto the teal */}
              <Image src="/images/brand/comprinno-logo.webp" alt="Comprinno" width={600} height={125} className="h-4 w-auto mix-blend-multiply" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tevico on LinkedIn"
              className="mt-2 -ml-3 flex size-11 items-center justify-center text-[#00303D] transition hover:-translate-y-0.5 hover:text-[#0A66C2]"
            >
              <LinkedInIcon className="size-5" />
            </a>
          </div>

          <nav aria-label="Quick links">
            <h3 className="font-bold">Quick links</h3>
            <ul className="mt-2.5 space-y-0.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="inline-block py-2 font-medium underline-offset-4 hover:text-black hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-bold">Contact</h3>
            <a href="mailto:connect@tevi.co" className="mt-4 inline-block font-semibold underline-offset-4 hover:text-black hover:underline">
              connect@tevi.co
            </a>
            <p className="mb-2 mt-5 text-xs font-bold">Newsletter</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/25 py-6 text-xs font-medium text-white sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 Tevico. A Comprinno product.</p>
          <div className="flex gap-4">
            <Link href="#" className="underline-offset-4 hover:text-[#7AE6DB] hover:underline">
              Terms of Use
            </Link>
            <Link href="#" className="underline-offset-4 hover:text-[#7AE6DB] hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
