import Image from "next/image";
import Link from "next/link";
import { cx } from "@/components/ui/primitives";
import type { WorkMeta } from "@/lib/work";

const briefs: Record<string, string> = {
  etranzact: "Equipping teams in Lagos and Abuja with branded staff materials.",
  onitiri: "Creating memorial stationery for services in Nigeria and the UK.",
  "credo-developer": "Launching Credo’s developer programme in Lagos.",
};

export function WorkGrid({ items, captions = briefs }: { items: WorkMeta[]; captions?: Record<string, string> }) {
  return (
    <div className="grid gap-px md:grid-cols-2">
      {items.map((work, index) => {
        const wide = index % 3 === 2 || (index === items.length - 1 && index % 3 === 0);
        return (
          <Link key={work.slug} href={`/work/${work.slug}`}
            className={cx("group relative isolate flex aspect-[4/3] items-end overflow-hidden bg-ink text-chalk focus-visible:z-10",
              wide ? "md:col-span-2 md:aspect-[2/1]" : "md:aspect-[8/9]")}>
            <div className="absolute inset-0">
              <Image data-project={work.slug} src={work.thumbnail?.src ?? work.cover} alt={work.thumbnail?.alt ?? work.coverAlt}
                fill sizes={wide ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]" />
            </div>
            <div aria-hidden className="scrim absolute inset-0" />
            <div className="relative w-full p-6 md:p-[clamp(2rem,4vw,4rem)]">
              <h2 className="t-h2">{work.client}</h2>
              <p className="t-body mt-2 max-w-[45ch]">{captions[work.slug] ?? briefs[work.slug] ?? work.title}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
