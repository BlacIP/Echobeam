import Image from "next/image";
import { Button, SelectionFrame } from "@/components/ui/primitives";
import { Reveal, Settle } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section className="relative z-10 flex min-h-[100svh] items-end overflow-hidden bg-ink text-chalk">
      <Settle className="absolute inset-0">
        <Image
          src="/images/stock/hero-lagos-team.jpg"
          alt="Team meeting around a table in a bright Lagos office"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </Settle>
      <div aria-hidden className="scrim absolute inset-0" />

      <div className="container-x relative pb-12 pt-32 md:pb-20">
        <Reveal>
          <p className="eyebrow text-accent">Brand studio · Lagos, Nigeria</p>
        </Reveal>
        <Reveal index={1}>
          <SelectionFrame tone="dark" className="mt-6 inline-block px-5 py-4 md:px-8 md:py-6">
            <h1 className="t-display max-w-[14ch]">
              We build brands and bring them <span className="text-accent">to life.</span>
            </h1>
          </SelectionFrame>
        </Reveal>
        <Reveal index={2} className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="t-body max-w-md text-mist">
            Strategy, identity, websites, campaigns, events and branded gifts — designed, produced and delivered by one team.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="light">Start a project</Button>
            <Button href="/work" variant="outline-dark">See our work</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
