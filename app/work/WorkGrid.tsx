"use client";

import { useState } from "react";
import { WorkCard } from "@/components/sections/WorkCard";
import { cx } from "@/components/ui/primitives";
import type { WorkMeta } from "@/lib/work";

export function WorkGrid({ items, filters }: { items: WorkMeta[]; filters: { slug: string; title: string }[] }) {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? items : items.filter((w) => (w.services as string[]).includes(active));

  return (
    <>
      <div role="group" aria-label="Filter by service" className="flex flex-wrap gap-2">
        {[{ slug: "all", title: "All work" }, ...filters].map((f) => (
          <button
            key={f.slug}
            type="button"
            aria-pressed={active === f.slug}
            onClick={() => setActive(f.slug)}
            className={cx(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              active === f.slug ? "border-ink bg-ink text-chalk" : "border-ink/20 hover:border-ink",
            )}
          >
            {f.title}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-x-6 gap-y-16 md:grid-cols-2">
        {shown.map((w) => (
          <WorkCard key={w.slug} work={w} />
        ))}
      </div>
      {shown.length === 0 && <p className="mt-12 text-muted">No projects in this category yet.</p>}
    </>
  );
}
