import Link from "next/link";
import { ArrowIcon, Eyebrow, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { WorkCard } from "@/components/sections/WorkCard";
import type { WorkMeta } from "@/lib/work";

export function FeaturedWork({ items, title = { lead: "Work that", follow: "works." } }: { items: WorkMeta[]; title?: { lead: string; follow: string } }) {
  if (items.length === 0) return null;
  const [first, ...rest] = items;
  return (
    <section className="relative z-10 py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-6">
            <Reveal><Eyebrow>Selected work</Eyebrow></Reveal>
            <Reveal index={1}><TwoTone lead={title.lead} follow={title.follow} /></Reveal>
          </div>
          <Reveal index={2}>
            <Link href="/work" className="group inline-flex items-center gap-2 font-medium">
              All work <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-12">
          <Reveal className="md:col-span-7"><WorkCard work={first} large /></Reveal>
          <div className="grid gap-14 md:col-span-5">
            {rest.slice(0, 2).map((w, i) => (
              <Reveal key={w.slug} index={i + 1}><WorkCard work={w} /></Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
