import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: string;
  className?: string;
};

/** Centered section title. The word wrapped in <strong> is set bold in Tevico deep teal (secondary). */
export function SectionHeading({ title, subtitle, eyebrow, className = "" }: Props) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary">{eyebrow}</p>
      )}
      <h2 className="text-balance text-3xl font-normal leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] [&_strong]:font-bold [&_strong]:text-secondary">
        {title}
      </h2>
      {subtitle && <p className="mx-auto mt-4 max-w-2xl text-base text-foreground/80 sm:text-lg">{subtitle}</p>}
    </div>
  );
}
