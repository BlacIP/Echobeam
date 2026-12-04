import Link from "next/link";
import { cx } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import type { Package } from "@/content/packages";

const groups = [
  { kind: "project", title: "One-off projects" },
  { kind: "monthly", title: "Monthly partnerships" },
] as const;

export function PackageCards({ items }: { items: Package[] }) {
  return (
    <section className="relative z-10 bg-paper py-16 md:py-24">
      <div className="container-x">
        {groups.map(group => (
          <section key={group.kind} className="mb-12 md:mb-16">
            <h2 className="t-h2 mb-6">{group.title}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
            {items.filter(p => p.engagement === group.kind).map((p, i) => (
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
                    <h3 className="t-h3 mt-2">{p.name}</h3>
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
          </section>
        ))}
        <Reveal>
          <p className="mt-10 text-muted">
            <b className="text-ink">Need just one thing?</b> Every service is also available as a one-off project, quoted per job.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
