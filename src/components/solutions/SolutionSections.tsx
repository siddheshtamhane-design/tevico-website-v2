import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Award, CircleCheck, Compass, FileText, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";

/*
 * Shared building blocks for the Solutions pages (Cloud Security, Security Assessment, Compliances, …), so every
 * solution page uses the same cards, the same "See it in the product" window and the same related-solutions row.
 */

export type Point = { title: string; body: string; Icon: LucideIcon };

/** A card with the shared icon tile; lifts with the teal shockwave on hover (as on the other internal pages). */
export function PointCard({ p, wash = false, children }: { p: Point; wash?: boolean; children?: ReactNode }) {
  return (
    <li
      className={`tv-card tv-pillar flex flex-col p-6 sm:p-8 ${
        wash ? "!bg-[radial-gradient(ellipse_120%_110%_at_0%_100%,rgb(76_203_191/0.22),rgb(76_203_191/0.07)_45%,transparent_75%)]" : ""
      }`}
    >
      <IconTile Icon={p.Icon} />
      <h3 className="mt-5 text-base font-semibold sm:text-lg">{p.title}</h3>
      <p className="mt-2 text-sm text-foreground/75">{p.body}</p>
      {children}
    </li>
  );
}

/** A small app window: three dots and a title bar, then the content. Lifts with the teal shockwave on hover. */
export function AppWindow({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`tv-card tv-pillar overflow-hidden !p-0 ${className}`}>
      <div className="flex items-center gap-2 border-b border-primary-20 bg-primary-20/50 px-4 py-2.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-primary-50" />
          ))}
        </span>
        <span className="ml-2 truncate text-[11px] font-semibold text-secondary">{title}</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

/** "What it does." — three cards. */
export function WhatItDoes({ points, subtitle }: { points: Point[]; subtitle?: string }) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="What it does"
          title={
            <>
              What it <strong>does.</strong>
            </>
          }
          subtitle={subtitle}
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {points.map((p) => (
            <PointCard key={p.title} p={p} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** "See it in the product." — an animated app window on a pale teal band, with the key points beneath. */
export function InProduct({ children, notes }: { children: ReactNode; notes: string[] }) {
  return (
    <section className="border-y border-primary-20 bg-[linear-gradient(180deg,#F5FBFA,#EEF8F6)] py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="In the product"
          title={
            <>
              See it in the <strong>product.</strong>
            </>
          }
        />
        <div aria-hidden className="mx-auto mt-12 max-w-3xl">
          {children}
        </div>
        <ul className="mx-auto mt-8 flex max-w-3xl flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-7">
          {notes.map((n) => (
            <li key={n} className="flex items-center gap-2 text-sm font-medium">
              <CircleCheck className="size-5 shrink-0 text-primary" strokeWidth={1.8} aria-hidden /> {n}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// TODO: link Architecture Review once its page exists
const SOLUTIONS: (Point & { href: string })[] = [
  { title: "Cloud Security", body: "Threats, access and exposure.", Icon: ShieldCheck, href: "/solutions/cloud-security" },
  { title: "Security Assessment", body: "One report for every finding.", Icon: FileText, href: "/solutions/security-assessment" },
  { title: "Compliances", body: "CIS, SOC 2, ISO 27001 and more.", Icon: Award, href: "/solutions/compliances" },
  { title: "Architecture Review", body: "Best-practice review and plan.", Icon: Compass, href: "#" },
];

/** "Related solutions." — the other solution pages (the current one left out). */
export function RelatedSolutions({ current }: { current: string }) {
  const items = SOLUTIONS.filter((s) => s.title !== current).slice(0, 3);
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Related"
          title={
            <>
              Related <strong>solutions.</strong>
            </>
          }
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((p) => (
            <PointCard key={p.title} p={p}>
              <Link
                href={p.href}
                className="tv-ico-hover mt-5 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-secondary underline-offset-4 hover:underline"
              >
                Know more <ArrowRight className="size-4" aria-hidden />
              </Link>
            </PointCard>
          ))}
        </ul>
      </Container>
    </section>
  );
}
