import Image from "next/image";
import Link from "next/link";
import type { WorkMeta } from "@/lib/work";
import { getService } from "@/content/services";
import { cx } from "@/components/ui/primitives";

export function WorkCard({ work, large = false }: { work: WorkMeta; large?: boolean }) {
  return (
    <Link href={`/work/${work.slug}`} className="group block">
      <div className={cx("relative overflow-hidden rounded-3xl bg-paper", large ? "aspect-[4/3] md:aspect-[4/5]" : "aspect-[4/3]")}>
        <Image
          data-project={work.slug}
          src={work.thumbnail?.src ?? work.cover}
          alt={work.thumbnail?.alt ?? work.coverAlt}
          fill
          sizes={large ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="text-sm text-muted">{work.client} · {work.year}</p>
          <p className="t-h3 mt-2">{work.title}</p>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {work.services.map((slug) => (
          <li key={slug} className="rounded-full border border-ink/20 px-3 py-1 text-xs text-muted">
            {getService(slug)?.title}
          </li>
        ))}
      </ul>
    </Link>
  );
}
