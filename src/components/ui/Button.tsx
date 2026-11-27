import Link from "next/link";
import type { ReactNode } from "react";

// Tevico design system "Button": teal fill, white semibold label, deep-teal on hover, 10px radius.
const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-secondary",
  outline: "bg-background text-foreground ring-1 ring-inset ring-border hover:bg-info-20",
} as const;

type ButtonProps = {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
};

export function Button({ href, variant = "primary", className = "", children }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-tv px-5 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
