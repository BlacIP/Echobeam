import Link from "next/link";
import { ArrowIcon, Eyebrow, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import type { Service } from "@/content/services";

export function ServiceRows({
  services,
  eyebrow = "What we do",
  lead = "Four disciplines.",
  follow = "One team.",
}: {
  services: Service[];
  eyebrow?: string;
  lead?: string;
  follow?: string;
}) {
  return (
    <section className="relative z-10 bg-ink py-24 text-chalk md:py-32">
      <div className="container-x">
        <Reveal><Eyebrow tone="dark">{eyebrow}</Eyebrow></Reveal>
        <Reveal index={1} className="mt-6">
          <TwoTone lead={lead} follow={follow} tone="dark" />
        </Reveal>

        <ul className="mt-14 border-b border-chalk/15 md:mt-20">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} index={i} className="border-t border-chalk/15">
              <Link
                href={`/services/${s.slug}`}
                className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-7 transition-colors hover:bg-ink-2 md:grid-cols-[8rem_1.2fr_1fr_auto] md:py-9 md:pr-4"
              >
                <span className="font-display text-xl text-mist md:text-3xl md:pl-4">{s.number}</span>
                <span className="t-h3">{s.title}</span>
                <span className="hidden text-mist md:block">{s.short}</span>
                <ArrowIcon className="size-6 text-accent transition-transform duration-300 group-hover:translate-x-1.5 md:size-7" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
