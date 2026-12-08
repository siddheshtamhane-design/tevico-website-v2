"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ByComprinno, Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

// TODO: dropdown items are placeholders until the Solutions / Resources / Contact pages are designed.
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "How it works?", href: "/how-it-works" },
  {
    label: "Solutions",
    href: "#",
    children: [
      { label: "Cloud Security", href: "/solutions/cloud-security" },
      { label: "CloudOps", href: "#" },
      { label: "SecOps", href: "#" },
      { label: "FinOps", href: "#" },
      { label: "Compliance", href: "#" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "#",
    children: [
      { label: "Blog", href: "/resources/blogs" },
      { label: "Case studies", href: "/resources/case-studies" },
      { label: "Docs", href: "#" },
    ],
  },
  {
    label: "Contact us",
    href: "#",
    children: [
      { label: "Talk to sales", href: "#" },
      { label: "Support", href: "#" },
    ],
  },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <Logo />
            <span aria-hidden className="h-5 w-px bg-border" />
            <ByComprinno />
          </div>
          {/* Desktop links */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    // a dropdown parent is current when one of its pages is open
                    aria-current={item.href === pathname || item.children?.some((c) => c.href === pathname) ? "page" : undefined}
                    className="flex items-center gap-1 py-2 font-medium transition-colors hover:text-secondary aria-[current=page]:font-semibold aria-[current=page]:shadow-[inset_0_-2px_0_var(--primary)]"
                  >
                    {item.label}
                    {item.children && <ChevronDown className="size-3.5" aria-hidden />}
                  </Link>
                  {item.children && (
                    <ul className="tv-card invisible absolute left-0 top-full min-w-48 py-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link href={child.href} className="block px-4 py-2 hover:bg-info-50">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <Link href="#" className="text-sm font-medium hover:text-secondary">
            Log in
          </Link>
          <Link
            href="#"
            className="tv-btn rounded-tv bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Try For Free
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border lg:hidden">
          <Container className="py-4">
            <ul className="divide-y divide-border">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="py-3">
                  <Link href={item.href} onClick={close} className="block font-medium">
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mt-2 space-y-2 pl-4 text-sm text-muted">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link href={child.href} onClick={close} className="block">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link href="#" onClick={close} className="rounded-tv py-2.5 text-center text-sm font-semibold ring-1 ring-inset ring-border">
                Log in
              </Link>
              <Link href="#" onClick={close} className="rounded-tv bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground">
                Try For Free
              </Link>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
