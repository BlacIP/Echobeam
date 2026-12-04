import Link from "next/link";
import { ArrowIcon, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { childrenOf, pillars, type Service } from "@/content/services";

/** The four numbered pillars, each followed by its unnumbered focus pages. */
export function ServiceRows({
  lead = "Four disciplines.",
  follow = "One team.",
  showPackagesLink = false,
  showMobileDescriptions = false,
}: {
  lead?: string;
  follow?: string;
  showPackagesLink?: boolean;
  showMobileDescriptions?: boolean;
}) {
  return (
    <section className="relative z-10 bg-ink py-24 text-chalk md:py-32">
      <div className="container-x">
        <Reveal index={1} className="mt-6">
          <TwoTone lead={lead} follow={follow} tone="dark" />
        </Reveal>

        <ul className="mt-14 border-b border-chalk/15 md:mt-20">
          {pillars.map((s, i) => (
            <Reveal as="li" key={s.slug} index={i} className="border-t border-chalk/15">
              <PillarRow service={s} showDescription={showMobileDescriptions} />
              {childrenOf(s.slug).length > 0 && (
                <ul>
                  {childrenOf(s.slug).map((c) => (
                    <li key={c.slug}>
                      <FocusRow service={c} showDescription={showMobileDescriptions} />
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </ul>
        {showPackagesLink && (
          <Link href="/packages" className="mt-8 inline-flex items-center gap-2 font-medium hover:text-accent">
            Explore packages <ArrowIcon className="size-5" />
          </Link>
        )}
      </div>
    </section>
  );
}

const rowGrid = "grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 md:grid-cols-[8rem_1.2fr_1fr_auto] md:pr-4";

function PillarRow({ service: s, showDescription }: { service: Service; showDescription: boolean }) {
  return (
    <Link href={`/services/${s.slug}`} className={`group ${rowGrid} py-7 transition-colors hover:bg-ink-2 md:py-9`}>
      <span className="font-display text-xl text-mist md:pl-4 md:text-3xl">{s.number}</span>
      <span>
        <span className="t-h3">{s.title}</span>
        {showDescription && <span className="mt-2 block text-sm text-mist md:hidden">{s.short}</span>}
      </span>
      <span className="hidden text-mist md:block">{s.short}</span>
      <ArrowIcon className="size-6 text-accent transition-transform duration-300 group-hover:translate-x-1.5 md:size-7" />
    </Link>
  );
}

function FocusRow({ service: s, showDescription }: { service: Service; showDescription: boolean }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className={`group ${rowGrid} -mt-3 pb-6 transition-colors hover:bg-ink-2 md:-mt-4 md:pb-8`}
    >
      <span aria-hidden className="text-right font-mono text-mist md:pr-6">↳</span>
      <span className="flex flex-wrap items-center gap-3">
        <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">{s.title}</span>
        {showDescription && <span className="w-full text-sm text-mist md:hidden">{s.short}</span>}
      </span>
      <span className="hidden text-mist md:block">{s.short}</span>
      <span className="flex w-6 justify-end md:w-7">
        <ArrowIcon className="size-5 text-chalk/60 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-accent" />
      </span>
    </Link>
  );
}
