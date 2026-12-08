import type { LucideIcon } from "lucide-react";

/**
 * The small square icon box used on cards across the internal pages. One look and one motion everywhere:
 * a pale teal tile with a deep-teal icon; when its card (.tv-pillar) is hovered or active, the tile fills
 * Tevico teal, the icon turns white and pops.
 */
export function IconTile({ Icon, className = "" }: { Icon: LucideIcon; className?: string }) {
  return (
    <span className={`tv-icotile flex size-11 shrink-0 items-center justify-center ${className}`}>
      <Icon className="tv-ico-pop size-5" strokeWidth={1.7} aria-hidden />
    </span>
  );
}
