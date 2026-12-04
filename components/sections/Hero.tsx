import Image from "next/image";
import type { ReactNode } from "react";
import { SelectionFrame } from "@/components/ui/primitives";
import { Reveal, Settle } from "@/components/ui/Reveal";

type HeroProps = {
  image: { src: string; alt: string };
  heading: ReactNode;
  intro: string;
  children: ReactNode;
  imageClassName?: string;
};

export function Hero({ image, heading, intro, children, imageClassName = "" }: HeroProps) {
  return (
    <section className="relative z-10 flex min-h-[100svh] items-end overflow-hidden bg-ink text-chalk">
      <Settle className="absolute inset-0">
        <Image
          {...image}
          fill
          priority
          sizes="100vw"
          className={`object-cover ${imageClassName}`}
        />
      </Settle>
      <div aria-hidden className="scrim absolute inset-0" />

      <div className="container-x relative pb-12 pt-32 md:pb-20">
        <Reveal index={1}>
          <SelectionFrame tone="dark" className="inline-block px-5 py-4 md:px-8 md:py-6">
            <h1 className="t-display max-w-[14ch]">
              {heading}
            </h1>
          </SelectionFrame>
        </Reveal>
        <Reveal index={2} className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="t-body max-w-md text-mist">
            {intro}
          </p>
          <div className="flex flex-wrap gap-3">
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
