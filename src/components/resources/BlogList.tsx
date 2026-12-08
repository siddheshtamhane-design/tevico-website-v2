"use client";

import { useState } from "react";
import { BookOpen, Coins, FileText, Settings2, ShieldCheck, type LucideIcon } from "lucide-react";
import { FeaturedCard, ResourceCard } from "./Cards";

type Cat = "Cost" | "Security" | "Operations" | "Product";
const ICON: Record<Cat, LucideIcon> = { Cost: Coins, Security: ShieldCheck, Operations: Settings2, Product: FileText };

// Placeholder posts from the lo-fi Blogs page. TODO: replace with real posts.
const POSTS: { cat: Cat; title: string }[] = [
  { cat: "Cost", title: "[Blog title]" },
  { cat: "Security", title: "[Blog title]" },
  { cat: "Operations", title: "[Blog title]" },
  { cat: "Product", title: "[Blog title]" },
  { cat: "Cost", title: "[Blog title]" },
  { cat: "Security", title: "[Blog title]" },
];
const FILTERS: ("All" | Cat)[] = ["All", "Cost", "Security", "Operations", "Product"];

export function BlogList() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const shown = f === "All" ? POSTS : POSTS.filter((p) => p.cat === f);
  return (
    <>
      <div role="tablist" aria-label="Filter posts" className="flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button
            key={x}
            type="button"
            role="tab"
            aria-selected={f === x}
            onClick={() => setF(x)}
            className={`min-h-10 px-4 text-sm font-semibold ring-1 ring-inset transition-colors ${
              f === x ? "tv-btn bg-primary text-primary-foreground ring-primary" : "bg-background text-foreground/80 ring-border hover:text-secondary"
            }`}
          >
            {x}
          </button>
        ))}
      </div>
      {f === "All" && (
        <div className="mt-6">
          <FeaturedCard kicker="Blog · Featured" title="[Featured blog title]" cta="Read the post" Icon={BookOpen} />
        </div>
      )}
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <ResourceCard key={`${p.cat}-${i}`} kicker={`Blog · ${p.cat}`} title={p.title} Icon={ICON[p.cat]} />
        ))}
      </div>
    </>
  );
}
