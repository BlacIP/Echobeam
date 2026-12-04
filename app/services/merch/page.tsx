import { pageMetadata } from "@/lib/metadata";
import { IncludedSection } from "@/components/sections/IncludedSection";
import { MerchRange } from "./MerchRange";
import type { Metadata } from "next";
import Image from "next/image";
import { Button, TwoTone } from "@/components/ui/primitives";
import { Reveal, Settle } from "@/components/ui/Reveal";
import { WorkCard } from "@/components/sections/WorkCard";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { getService } from "@/content/services";
import { ServicePackage } from "@/components/sections/ServicePackage";
import { merchMosaic, range, useCases } from "@/content/merch";
import { site } from "@/content/site";
import { getAllWork } from "@/lib/work";

const service = getService("merch")!;
const quote = "/contact?service=merch";

export const metadata: Metadata = pageMetadata({
  path: "/services/merch",
  title: service.title,
  description: service.intro,
  image: range[0].image,
});

export default async function MerchPage() {
  const related = (await getAllWork()).filter((w) => w.services.includes("merch") && w.slug !== "credo-developer").slice(0, 2);
  return (
    <>
      {/* Hero: copy left, product mosaic right */}
      <section className="relative z-10 grid min-h-[100svh] lg:grid-cols-2">
        <div className="order-2 grid grid-cols-2 gap-px bg-line lg:pt-[4.9rem]">
          {merchMosaic.map((r, i) => (
            <div key={r.title} className="relative aspect-square overflow-hidden lg:aspect-auto">
              <Settle className="absolute inset-0">
                <Image src={r.image.src} alt={r.image.alt} fill priority={i < 2} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </Settle>
            </div>
          ))}
        </div>
        <div className="order-1 flex flex-col justify-end gap-8 px-[clamp(1.25rem,4vw,4rem)] pb-14 pt-28 lg:pb-20 lg:pt-40">
          <Reveal index={1}>
            <TwoTone as="h1" lead={service.statement.lead} follow={service.statement.follow} className="t-display" breakLine />
          </Reveal>
          <Reveal index={2}><p className="t-lead max-w-xl text-muted">{service.intro}</p></Reveal>
          <Reveal index={3} className="flex flex-wrap gap-3">
            <Button href={quote}>Get a quote</Button>
            <Button href="#range" variant="outline">See the range</Button>
          </Reveal>
        </div>
      </section>

      <IncludedSection id="range"><MerchRange /></IncludedSection>

      {/* How it works */}
      <section className="relative z-10 bg-ink py-20 text-chalk md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Reveal index={1}><TwoTone lead="One team," follow="brief to box." tone="dark" className="t-h2" breakLine /></Reveal>
            <Reveal index={2}><p className="t-body max-w-sm text-mist">You deal with one team from the first conversation to delivery. We handle sourcing, artwork, samples and production.</p></Reveal>
          </div>
          <ol className="divide-y divide-chalk/20 border-y border-chalk/20 lg:col-span-8">
            {service.steps.map((step, i) => (
              <Reveal as="li" key={step.title} index={i} className="grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-2 py-5 md:grid-cols-[2rem_1fr_1.4fr]">
                <p className="text-sm text-mist">0{i + 1}</p>
                <p className="t-h3">{step.title}</p>
                <p className="col-start-2 text-mist md:col-start-3">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Use cases */}
      <section className="relative z-10 py-24 md:py-32">
        <div className="container-x">
          <Reveal index={1} className="mt-6"><TwoTone lead="Merch with" follow="a job to do." /></Reveal>
          <ul className="mt-12 border-b border-line">
            {useCases.map((u) => (
              <li key={u.title} className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:gap-8">
                <h3 className="t-h3 md:col-span-4">{u.title}</h3>
                <p className="t-body text-muted md:col-span-4">{u.text}</p>
                <p className="text-sm leading-relaxed md:col-span-4">
                  {u.kit.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
          <Button href={quote} className="mt-8">Get a quote</Button>
        </div>
      </section>

      {/* Clients */}
      <section className="relative z-10 overflow-hidden border-y border-line bg-paper py-10">
        <ul className="container-x flex flex-wrap gap-x-8 gap-y-3">
          {site.clients.map((client) => <li key={client} className="font-display text-xl font-medium tracking-tight">{client}</li>)}
        </ul>
      </section>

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

      <ServicePackage service={service} />
      <ClosingCTA href={quote} label="Get a merch quote" />
    </>
  );
}
