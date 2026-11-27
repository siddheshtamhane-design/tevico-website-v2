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

// Tevico teal footer (light → deep teal gradient, the logomark's teals): dark ink text (≈ 9:1 on the teal), cursor torch in white.
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#7AE6DB_0%,#4CCBBF_45%,#19AB9D_100%)] pt-14 text-sm text-[#00303D]">
      <Torch tone="light" cell={10} radius={210} signals={50} span={[1600, 520]} />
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
            <ul className="mt-2 -ml-3.5 flex">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    aria-label={s.name}
                    className="flex size-11 items-center justify-center text-xs font-semibold transition hover:text-black hover:underline"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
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
