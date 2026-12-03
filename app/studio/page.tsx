import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/sections/PageHeader";
import { Sectors } from "@/components/sections/Sectors";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  path: "/studio",
  title: "Studio",
  image: { src: "/images/work/credo-developer/printed-materials.webp", alt: "Merchandise boxes printed for Credo’s developer meetup" },
  description: `Echobeam is an independent brand studio in Lagos, Nigeria — founded in ${site.founded} as ${site.formerName}.`,
});

export default function StudioPage() {
  return (
    <>
      <PageHeader
        lead="Bridging ideas"
        follow="with design."
        intro={`We opened in Lagos in ${site.founded} as ${site.formerName}, a small design and print studio. Today we’re Echobeam, an independent team of strategists, designers, developers and makers.`}
      />

      {/* Bento: approach + values */}
      <section className="relative z-10 pb-24 md:pb-36">
        <div className="container-x grid gap-4 md:grid-cols-4">
          <Reveal className="flex flex-col justify-center rounded-3xl bg-ink p-8 text-chalk md:col-span-2 md:min-h-[22rem] md:p-12">
            <h2 className="t-h3">We started with design and print.</h2>
            <p className="t-body mt-4 max-w-[44ch] text-mist">Clients who came to us for print began asking us to build their websites, shape campaigns and run events. Our team grew with those briefs.</p>
          </Reveal>
          <Reveal index={1} className="md:col-span-2">
            <figure className="relative flex aspect-[4/3] items-end overflow-hidden rounded-3xl bg-ink md:aspect-auto md:h-full">
              <Image src="/images/work/credo-developer/printed-materials.webp" alt="Blue and yellow artwork printed across two Credo merchandise box lids" fill sizes="(min-width: 1440px) 655px, (min-width: 768px) 46vw, 100vw" className="object-cover" />
              <figcaption className="relative w-full bg-ink/85 px-6 py-3 text-sm text-chalk">Merchandise boxes we produced for the Credo Developer Meetup in Lagos.</figcaption>
            </figure>
          </Reveal>
          {site.values.map((v, i) => (
            <Reveal key={v.title} index={i + 2} className="rounded-3xl border border-line bg-card p-8">
              <p className="font-display text-xl font-semibold">{v.title}</p>
              <p className="mt-3 text-muted">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Working with the studio */}
      <section className="relative z-10 border-t border-line py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Reveal><h2 className="t-h3">From the first workshop to the final delivery.</h2></Reveal>
            <Reveal index={1}>
              <p className="t-body text-muted">
                Some clients come to us for a single print run. Others work with us each month or bring us in for a full brand launch. Either way, we stay <span className="mark text-ink">close to our clients</span> and talk openly about what we can make with the time and budget they have.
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
