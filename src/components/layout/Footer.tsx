import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "./NewsletterForm";
import { Torch } from "@/components/ui/Torch";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "How it works?", href: "/how-it-works" },
  { label: "Solutions", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Contact us", href: "#" },
];

// TODO: add real social profile URLs.
const SOCIALS = [
  { label: "X", name: "Tevico on X", href: "#" },
  { label: "in", name: "Tevico on LinkedIn", href: "#" },
];

// Tevico teal footer (light → deep teal gradient, the logomark's teals): dark ink text (≈ 9:1 on the teal), white tiles for the logos, cursor torch in white.
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#7AE6DB_0%,#4CCBBF_45%,#19AB9D_100%)] pt-14 text-sm text-[#00303D]">
      <Torch tone="light" cell={10} radius={210} signals={50} span={[1600, 520]} />
      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr]">
          <div>
            {/* the wordmark's teal "co" needs a white tile to show on the teal footer */}
            <span className="inline-flex bg-white px-3 py-2 shadow-[0_6px_18px_-8px_rgb(0_48_61/0.45)]">
              <Logo />
            </span>
            <p className="mt-4 max-w-64 text-sm font-medium">Your Ops. Our outcome.</p>
            <a
              href="https://comprinno.net"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 rounded-tv bg-white px-3 py-2 text-xs font-medium text-foreground/80 shadow-[0_6px_18px_-8px_rgb(0_48_61/0.45)] transition hover:-translate-y-0.5"
            >
              A product of
              <Image src="/images/brand/comprinno-logo.webp" alt="Comprinno" width={600} height={125} className="h-4 w-auto" />
            </a>
            <ul className="mt-5 flex gap-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    aria-label={s.name}
                    className="flex size-8 items-center justify-center rounded-tv bg-white text-xs font-semibold text-[#00303D] transition hover:bg-[#00303D] hover:text-white"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links">
            <h3 className="font-bold">Quick links</h3>
            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="font-medium underline-offset-4 hover:text-black hover:underline">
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

        <div className="mt-12 flex flex-col gap-3 border-t border-[#00303D]/20 py-6 text-xs font-medium sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 Tevico. A Comprinno product.</p>
          <div className="flex gap-4">
            <Link href="#" className="underline-offset-4 hover:text-black hover:underline">
              Terms of Use
            </Link>
            <Link href="#" className="underline-offset-4 hover:text-black hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
