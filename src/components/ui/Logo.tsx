import Image from "next/image";
import Link from "next/link";

/** Official Tevico 2026 wordmark (black "tevi" + teal "co"), per the Logo Usage Guidelines. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Tevico home" className={`inline-flex shrink-0 ${className}`}>
      <Image src="/images/brand/tevico-logo.png" alt="Tevico" width={2048} height={577} priority className="h-6 w-auto sm:h-7" />
    </Link>
  );
}

/** "by Comprinno" endorsement shown next to the Tevico wordmark. */
export function ByComprinno({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://comprinno.net"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium text-muted hover:text-foreground ${className}`}
    >
      by
      <Image src="/images/brand/comprinno-logo.webp" alt="Comprinno" width={600} height={125} className="h-3 w-auto" />
    </a>
  );
}
