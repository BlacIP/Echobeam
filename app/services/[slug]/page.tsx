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
import { WorkGrid } from "@/app/work/WorkGrid";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Hero } from "@/components/sections/Hero";
import { getService, services } from "@/content/services";
import { ServicePackage } from "@/components/sections/ServicePackage";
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
  const digital = slug === "digital";
  const campaigns = slug === "campaigns";
  const events = slug === "events";
  const briefHref = `/contact?service=${service.slug}`;
  const campaignEnquiry = "Discuss your campaign";
  const brandEnquiry = slug === "brand" ? "Discuss your brand" : undefined;

  const projects = (await getAllWork()).filter((w) => w.services.includes(service.slug));
  const launch = campaigns || events ? projects.find((w) => w.slug === "credo-developer") : undefined;
  const related = projects
    .filter((w) => w !== launch && !(slug === "gifting" && w.slug === "credo-developer"))
    .slice(0, 2);

  return (
    <>
      {events ? (
        <Hero
          image={service.image}
          imageClassName="object-[63%_center] lg:object-center"
          heading={<>{service.statement.lead} <span className="text-accent">{service.statement.follow}</span></>}
          intro={service.intro}
        >
          <Button href={briefHref} variant="light">Talk to us about events</Button>
        </Hero>
      ) : (
      <section className={cx("relative z-10 grid lg:grid-cols-2", digital ? "lg:min-h-[100svh]" : "min-h-[100svh]")}>
        <div className={cx("relative overflow-hidden lg:order-2 lg:min-h-full", digital ? "mt-16 aspect-[4/3] bg-[#d9d6cd] lg:mt-0 lg:aspect-auto" : "min-h-[50svh] bg-ink")}>
          <Settle className="absolute inset-0">
            <Image src={service.image.src} alt={service.image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Settle>
        </div>
        <div className={cx("flex flex-col justify-end gap-8 px-[clamp(1.25rem,4vw,4rem)] pb-14 lg:pb-20 lg:pt-40", digital ? "pt-8" : "pt-28")}>
          <Reveal index={1}>
            <TwoTone as="h1" lead={service.statement.lead} follow={service.statement.follow} className="t-display" breakLine />
          </Reveal>
          <Reveal index={2}><p className="t-lead max-w-xl text-muted">{service.intro}</p></Reveal>
          <Reveal index={3}><Button href={briefHref}>{brandEnquiry ?? (campaigns ? campaignEnquiry : digital ? "Discuss your digital project" : `Talk to us about ${service.title.toLowerCase()}`)}</Button></Reveal>
        </div>
      </section>
      )}

      {launch && (
        <section className="relative z-10">
          <WorkGrid
            items={[events ? { ...launch, thumbnail: { src: launch.cover, alt: launch.coverAlt } } : launch]}
            captions={{ [launch.slug]: events
              ? "For Credo’s first developer meetup in Lagos, we set up the room, produced the event signage and packed the branded boxes guests took home."
              : "For Credo’s developer programme launch in Lagos, we planned and ran the event and produced the printed materials and merchandise." }}
          />
        </section>
      )}

      <IncludedSection heading={events ? { lead: "Events", follow: "we organise." } : undefined}>
        {service.occasions && (
          <>
            <h3 className="t-h3 mb-4">Gifting occasions</h3>
            <ul className="grid gap-x-6 border-b border-line md:grid-cols-3">
              {service.occasions.map((occasion) => <li key={occasion} className={includedRow}>{occasion}</li>)}
            </ul>
            <h3 className="t-h3 mb-4 mt-10">What we handle</h3>
          </>
        )}
        {service.itemGroups ? (
          <div className="grid gap-8 md:grid-cols-3">
            {service.itemGroups.map((group) => (
              <div key={group.title}>
                <h3 className="t-h3 mb-4">{group.title}</h3>
                <ul className="border-b border-line">
                  {group.items.map((item) => <li key={item} className={includedRow}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ) : (<ul className={includedList}>
          {service.items.map((item) => (
            <li key={item} className={includedRow}>
              {campaigns && item === "Events & launches" ? (
                <Link href="/services/events" className="underline underline-offset-4">Events &amp; launches <span aria-hidden>→</span></Link>
              ) : item}
            </li>
          ))}
        </ul>)}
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
        <GiftingDetails steps={service.steps} related={related} />
      ) : (<>
      {/* How we work */}
      <section className="relative z-10 bg-ink py-24 text-chalk md:py-32">
        <div className="container-x">
          <Reveal index={1} className="mt-6"><TwoTone lead={events ? "What we" : digital ? "From wireframe" : "A clear path,"} follow={events ? "handle." : digital ? "to launch." : "start to finish."} tone="dark" /></Reveal>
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

      </>)}
      <ServicePackage service={service} />
      <ClosingCTA
        href={briefHref}
        label={brandEnquiry ?? (slug === "gifting" ? "Discuss your gifting brief" : events ? "Discuss your event" : campaigns ? campaignEnquiry : undefined)}
      />
    </>
  );
}
