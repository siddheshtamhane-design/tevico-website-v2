import type { ReactNode } from "react";

/** A section's small uppercase label, set between two short dashes (e.g. "— YOUR —"). */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-3 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary ${className}`}>
      <span aria-hidden className="h-px w-8 bg-secondary/50" />
      {children}
      <span aria-hidden className="h-px w-8 bg-secondary/50" />
    </p>
  );
}
