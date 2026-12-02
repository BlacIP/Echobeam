import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/sections/PageHeader";
import { Sectors } from "@/components/sections/Sectors";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `Echobeam is an independent brand studio in Lagos, Nigeria — founded in ${site.founded} as ${site.formerName}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        lead="Bridging ideas"
        follow="with design."
        intro={`Founded in ${site.founded} as ${site.formerName}, Echobeam is an independent brand studio in Lagos. We’re strategists, designers, developers and makers in one team.`}
      />

      {/* Bento: approach + values */}
      <section className="relative z-10 pb-24 md:pb-36">
        <div className="container-x grid gap-4 md:grid-cols-4">
          <Reveal className="flex min-h-[22rem] flex-col justify-between rounded-3xl bg-ink p-8 text-chalk md:col-span-2 md:p-12">
            <p className="eyebrow text-accent">Our approach</p>
            <div>
              <p className="t-h3">Strategy, design, digital and production under one roof.</p>
              <p className="mt-4 text-mist">One-off job, monthly retainer or a full brand launch: we’ve got you covered.</p>
            </div>
          </Reveal>
          <Reveal index={1} className="relative min-h-[22rem] overflow-hidden rounded-3xl md:col-span-2">
            <Image src="/images/stock/team-laptop.jpg" alt="Team of professionals working together around a laptop" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          {site.values.map((v, i) => (
            <Reveal key={v.title} index={i + 2} className="rounded-3xl border border-line bg-card p-8">
              <p className="font-display text-xl font-semibold">{v.title}</p>
              <p className="mt-3 text-muted">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="relative z-10 border-t border-line py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><Reveal><Eyebrow>Our story</Eyebrow></Reveal></div>
          <div className="space-y-6 lg:col-span-7">
            <Reveal><p className="t-lead">We started as {site.formerName}, a small design and print studio in Lagos.</p></Reveal>
            <Reveal index={1}>
              <p className="t-body text-muted">
                Over the years our clients asked for more: brand strategy, websites, campaigns, events and gifts their teams and customers would keep. Echobeam is what we became — one team that can take an idea from the first workshop to the final delivery.
              </p>
            </Reveal>
            <Reveal index={2}>
              <p className="t-body text-muted">
                What hasn’t changed is how we work: <span className="mark text-ink">close to our clients, honest about what’s possible</span>, and proud of the craft in every piece we hand over.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Sectors />
      <ClosingCTA />
    </>
  );
}
