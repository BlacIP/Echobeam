import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { getService } from "@/content/services";

const cards = [
  { slug: "events", steps: ["Strategy & planning", "Branding & production", "Vendors & venue", "On-the-day management"] },
  { slug: "gifting", steps: ["Kit design", "Stock storage", "Scheduled sends", "Delivery to each recipient"] },
] as const;

export function HighlightBand() {
  return (
    <section className="relative z-10 bg-ink py-6 md:py-8">
      <div className="container-x grid gap-6 lg:grid-cols-2">
        {cards.map((c, i) => {
          const s = getService(c.slug)!;
          return (
            <Reveal key={c.slug} index={i}>
              <Link href={`/services/${s.slug}`} className="group relative flex min-h-[34rem] flex-col justify-between overflow-hidden rounded-3xl p-6 text-chalk md:min-h-[40rem] md:p-10">
                <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div aria-hidden className="scrim absolute inset-0" />
                <div className="relative flex items-start justify-between">
                  <p className="text-sm text-accent">{s.title}</p>
                  <ArrowIcon className="size-7 text-chalk transition-transform group-hover:translate-x-1.5" />
                </div>
                <div className="relative">
                  <h3 className="t-h2 max-w-[14ch]">
                    {s.statement.lead} <span className="text-accent">{s.statement.follow}</span>
                  </h3>
                  <ul className="mt-8 grid grid-cols-2 gap-3">
                    {c.steps.map((step, n) => (
                      <li key={step} className="rounded-2xl border border-chalk/15 bg-ink/55 p-4 backdrop-blur-md">
                        <p className="text-sm text-accent">0{n + 1}</p>
                        <p className="mt-1 font-display text-lg font-semibold leading-tight">{step}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
