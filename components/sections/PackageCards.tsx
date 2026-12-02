import Link from "next/link";
import { Eyebrow, TwoTone, cx } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import type { Package } from "@/content/packages";

export function PackageCards({ items, showHeader = true }: { items: Package[]; showHeader?: boolean }) {
  return (
    <section className="relative z-10 bg-paper py-24 md:py-32">
      <div className="container-x">
        {showHeader && (
          <div className="space-y-6">
            <Reveal><Eyebrow>Ways to work with us</Eyebrow></Reveal>
            <Reveal index={1}><TwoTone lead="Pick the shape" follow="that fits." /></Reveal>
          </div>
        )}
        <div className={cx("grid gap-4 sm:grid-cols-2 xl:grid-cols-4", showHeader && "mt-14")}>
          {items.map((p, i) => (
            <Reveal key={p.slug} index={i} className="h-full">
              <div
                id={p.slug}
                className={cx(
                  "flex h-full scroll-mt-28 flex-col gap-3 rounded-3xl border p-8",
                  p.featured ? "border-ink bg-ink text-chalk" : "border-line bg-card",
                )}
              >
                <span className={cx("self-start rounded-full px-3 py-1 text-sm font-semibold", p.featured ? "bg-accent text-ink" : "bg-paper")}>
                  {p.tag}
                </span>
                <p className="t-h3 mt-2">{p.name}</p>
                <p className={cx("mb-3", p.featured ? "text-mist" : "text-muted")}>{p.for}</p>
                <ul className="flex-1">
                  {p.includes.map((item) => (
                    <li key={item} className={cx("border-t py-3", p.featured ? "border-chalk/15" : "border-line")}>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?package=${p.slug}`}
                  className={cx(
                    "mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition-colors",
                    p.featured ? "bg-chalk text-ink hover:bg-accent" : "border border-ink/25 hover:border-ink",
                  )}
                >
                  Enquire about {p.name}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-10 text-muted">
            <b className="text-ink">Need just one thing?</b> Every service is also available as a one-off project, quoted per job.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
