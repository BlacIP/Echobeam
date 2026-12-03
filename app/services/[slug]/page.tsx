import { pageMetadata } from "@/lib/metadata";
import { IncludedSection, includedList, includedRow } from "@/components/sections/IncludedSection";
import { GiftingDetails } from "./GiftingDetails";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, TwoTone, cx } from "@/components/ui/primitives";
import { Reveal, Settle } from "@/components/ui/Reveal";
import { WorkCard } from "@/components/sections/WorkCard";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { getService, services } from "@/content/services";
import { getPackage } from "@/content/packages";
import { getAllWork } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // Branded Merchandise & Print has its own landing page at app/services/merch
  return services.filter((s) => s.slug !== "merch").map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ path: `/services/${s.slug}`, title: s.title, description: s.intro, image: s.image });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const pkg = getPackage(service.packageSlug);
  const related = (await getAllWork()).filter((w) => w.services.includes(service.slug)).slice(0, 2);
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      {/* Split hero */}
      <section className="relative z-10 grid min-h-[100svh] lg:grid-cols-2">
        <div className="relative min-h-[50svh] overflow-hidden bg-ink lg:order-2 lg:min-h-full">
          <Settle className="absolute inset-0">
            <Image src={service.image.src} alt={service.image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Settle>
        </div>
        <div className="flex flex-col justify-end gap-8 px-[clamp(1.25rem,4vw,4rem)] pb-14 pt-28 lg:pb-20 lg:pt-40">
          <Reveal index={1}>
            <TwoTone as="h1" lead={service.statement.lead} follow={service.statement.follow} className="t-display" breakLine />
          </Reveal>
          <Reveal index={2}><p className="t-lead max-w-xl text-muted">{service.intro}</p></Reveal>
          <Reveal index={3}><Button href={`/contact?service=${service.slug}`}>Talk to us about {service.title.toLowerCase()}</Button></Reveal>
        </div>
      </section>

      <IncludedSection>
        <ul className={includedList}>
          {service.items.map((item) => <li key={item} className={includedRow}>{item}</li>)}
        </ul>
        {service.crossLink && (
          <Link
            href={`/services/${service.crossLink.slug}`}
            className="group mt-8 flex flex-col gap-2 rounded-3xl bg-paper p-6 sm:flex-row sm:items-center sm:justify-between md:p-7"
          >
            <span className="t-body text-muted">{service.crossLink.text}</span>
            <span className="inline-flex items-center gap-2 font-medium text-ink">
              <span aria-hidden className="inline-block size-1.5 bg-ink transition-colors group-hover:bg-accent" />
              <span className="underline-offset-4 group-hover:underline">{service.crossLink.label}</span>
            </span>
          </Link>
        )}
      </IncludedSection>

      {slug === "gifting" ? (
        <GiftingDetails steps={service.steps} related={related} pkg={pkg} others={others} />
      ) : (<>
      {/* How we work */}
      <section className="relative z-10 bg-ink py-24 text-chalk md:py-32">
        <div className="container-x">
          <Reveal index={1} className="mt-6"><TwoTone lead="A clear path," follow="start to finish." tone="dark" /></Reveal>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, i) => (
              <Reveal as="li" key={step.title} index={i} className="rounded-3xl bg-ink-2 p-7">
                <p className="text-sm text-accent">0{i + 1}</p>
                <p className="t-h3 mt-3">{step.title}</p>
                <p className="mt-3 text-mist">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section className="relative z-10 py-24 md:py-32">
          <div className="container-x">
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              {related.map((w, i) => (
                <Reveal key={w.slug} index={i}><WorkCard work={w} /></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Package + other services */}
      <section className="relative z-10 bg-paper py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {pkg && (
            <Reveal className="lg:col-span-5">
              <div className="rounded-3xl bg-ink p-8 text-chalk md:p-10">
                <p className="t-h2 mt-4">{pkg.name}</p>
                <p className="mt-2 text-mist">{pkg.for} · {pkg.tag}</p>
                <ul className="mt-6">
                  {pkg.includes.map((item) => (
                    <li key={item} className="border-t border-chalk/15 py-3">{item}</li>
                  ))}
                </ul>
                <Link href={`/packages#${pkg.slug}`} className="mt-6 inline-flex bg-chalk px-5 py-3 text-sm font-medium text-ink hover:bg-accent">
                  See all packages
                </Link>
              </div>
            </Reveal>
          )}
          <div className={cx(pkg ? "lg:col-span-7" : "lg:col-span-12")}>
            <ul className="mt-6 border-b border-line">
              {others.map((s, i) => (
                <Reveal as="li" key={s.slug} index={i} className="border-t border-line">
                  <Link href={`/services/${s.slug}`} className="group flex items-baseline justify-between gap-6 py-6">
                    <span className="t-h3 transition-colors group-hover:text-muted">{s.title}</span>
                    <span className="hidden text-muted sm:block">{s.short}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      </>)}
      <ClosingCTA />
    </>
  );
}
