"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon, TwoTone } from "@/components/ui/primitives";
import { ClientMarquee } from "./ClientMarquee";
import type { WorkMeta } from "@/lib/work";

function ProjectCaption({ work }: { work: WorkMeta }) {
  const credo = work.slug === "credo-developer";
  return (
    <div>
      <h3 className="t-h3">{work.client}</h3>
      <p className="mt-3 font-display text-xl">{credo ? "Launching Credo’s developer programme" : work.title}</p>
      <p className="t-body mt-3 max-w-[44ch] text-muted">{credo ? "We planned and ran Credo’s first developer meetup in Lagos, from setting up the room to producing the merchandise boxes at each seat." : work.summary}</p>
      <Link href={`/work/${work.slug}`} aria-label={`View ${work.client} project`} className="mt-6 inline-flex items-center gap-2 font-medium hover:underline">
        View project <ArrowIcon className="size-5" />
      </Link>
    </div>
  );
}

export function FeaturedWork({ items }: { items: WorkMeta[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const gallery = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const panels = Array.from(gallery.current?.children ?? []);
    function syncProject() {
      if (!media.matches || !panels.length) return;
      const midpoint = window.innerHeight / 2;
      const index = panels.findIndex(panel => panel.getBoundingClientRect().bottom > midpoint);
      setActiveIndex(index === -1 ? panels.length - 1 : index);
    }
    syncProject();
    window.addEventListener("scroll", syncProject, { passive: true });
    window.addEventListener("resize", syncProject);
    return () => {
      window.removeEventListener("scroll", syncProject);
      window.removeEventListener("resize", syncProject);
    };
  }, [items]);

  if (!items.length) return null;
  return (
    <section id="our-projects" className="relative z-10 bg-bone">
      <div className="lg:grid lg:grid-cols-[2fr_3fr]">
        <div className="px-[clamp(1.25rem,4vw,4rem)] py-12 lg:sticky lg:top-20 lg:flex lg:h-[calc(100svh-5rem)] lg:flex-col lg:justify-between lg:self-start lg:py-10">
          <TwoTone lead="Our" follow="projects." />
          <div className="hidden lg:block"><ProjectCaption work={items[activeIndex] ?? items[0]} /></div>
          <Link href="/work" className="mt-5 inline-flex w-fit items-center gap-2 font-medium hover:underline">
            View all projects <ArrowIcon className="size-5" />
          </Link>
        </div>
        <div ref={gallery}>
          {items.slice(0, 3).map(work => (
            <article key={work.slug}>
              <Link href={`/work/${work.slug}`} aria-label={`Open ${work.client} project`} className="relative block aspect-[4/3] overflow-hidden bg-paper lg:aspect-auto lg:h-[calc(100svh-5rem)]">
                <Image data-project={work.slug} src={work.thumbnail?.src ?? work.cover} alt={work.thumbnail?.alt ?? work.coverAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
              </Link>
              <div className="px-[clamp(1.25rem,4vw,4rem)] pb-12 pt-5 lg:hidden"><ProjectCaption work={work} /></div>
            </article>
          ))}
        </div>
      </div>
      <ClientMarquee />
    </section>
  );
}
