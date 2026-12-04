"use client";

import Image from "next/image";
import Link from "next/link";
import { forwardRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowIcon, cx } from "@/components/ui/primitives";
import { merchMosaic } from "@/content/merch";
import { childrenOf, getService, pillars, services, type ServiceSlug } from "@/content/services";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Shown in the preview card until a service is hovered or focused */
const defaultPreview = {
  key: "packages",
  href: "/packages",
  image: { src: "/images/stock/team-laptop.jpg", alt: "" },
  title: "Not sure where to start?",
  text: "",
  cta: "See our packages",
};

function previewFor(slug: ServiceSlug | null) {
  const s = slug ? getService(slug) : undefined;
  if (!s) return defaultPreview;
  return {
    key: s.slug,
    href: `/services/${s.slug}`,
    image: s.image,
    title: s.title,
    text: s.short,
    cta: `Explore ${s.title}`,
  };
}

/** Desktop Services mega panel. Rendered by Nav, which owns open/close state. */
export const MegaMenu = forwardRef<HTMLDivElement, { id: string; onPointerEnter: () => void; onPointerLeave: () => void }>(
  function MegaMenu({ id, onPointerEnter, onPointerLeave }, ref) {
    const reduce = useReducedMotion();
    // The last service hovered/focused stays in the card, so the cursor can travel to it and click
    const [active, setActive] = useState<ServiceSlug | null>(null);
    const preview = previewFor(active);
    const track = (slug: ServiceSlug) => ({ onPointerEnter: () => setActive(slug), onFocus: () => setActive(slug) });

    return (
      <motion.div
        ref={ref}
        id={id}
        initial={reduce ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6 }}
        transition={{ duration: 0.25, ease }}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className="absolute inset-x-0 top-full hidden border-b border-ink/10 bg-bone shadow-[0_24px_48px_-24px_rgb(17_19_22/0.25)] md:block"
      >
        <div className="container-x grid gap-10 py-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="mt-6 grid gap-x-10 gap-y-2 sm:grid-cols-2">
              {pillars.map((p) => (
                <li key={p.slug} className="border-t border-line pt-4 pb-4">
                  <Link href={`/services/${p.slug}`} className="group block" {...track(p.slug)}>
                    <span className="flex items-baseline gap-3">
                      <span className={cx("text-sm transition-colors", active === p.slug ? "text-ink" : "text-soft")}>{p.number}</span>
                      <span
                        className={cx(
                          "font-display text-xl font-semibold tracking-tight text-ink decoration-accent decoration-2 underline-offset-4 group-hover:underline",
                          active === p.slug && "underline",
                        )}
                      >
                        {p.title}
                      </span>
                    </span>
                    <span className="mt-1.5 block pl-8 text-sm leading-relaxed text-muted">{p.short}</span>
                  </Link>
                  {childrenOf(p.slug).map((c) => (
                    <Link
                      key={c.slug}
                      href={`/services/${c.slug}`}
                      className="group mt-3 flex items-center gap-2 pl-8 text-[0.95rem] text-ink"
                      {...track(c.slug)}
                    >
                      <span aria-hidden className="font-mono text-soft">↳</span>
                      <span
                        className={cx(
                          "font-medium decoration-accent decoration-2 underline-offset-4 group-hover:underline",
                          active === c.slug && "underline",
                        )}
                      >
                        {c.title}
                      </span>
                    </Link>
                  ))}
                </li>
              ))}
            </ul>
          </div>

          {/* Preview card: follows whatever service is hovered or focused */}
          <Link
            href={preview.href}
            aria-label={preview.cta}
            className="group relative flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 text-chalk lg:col-span-4"
          >
            {/* All images stay mounted so swapping is instant; only opacity changes */}
            {[defaultPreview, ...services.map((s) => previewFor(s.slug))].map((p) => {
              const mosaic = p.key === "merch";
              const images = mosaic ? merchMosaic.map((tile) => tile.image) : [p.image];
              return (
                <span
                  key={p.key}
                  aria-hidden
                  className={cx(
                    "absolute inset-0 grid transition-[opacity,transform] duration-500 group-hover:scale-[1.03]",
                    mosaic && "grid-cols-2 grid-rows-2 gap-px",
                    p.key === preview.key ? "opacity-100" : "opacity-0",
                  )}
                >
                  {images.map((image) => (
                    <span key={image.src} className="relative">
                      <Image src={image.src} alt="" fill sizes={mosaic ? "(min-width: 1024px) 15vw, 50vw" : "(min-width: 1024px) 30vw, 100vw"} className="object-cover" />
                    </span>
                  ))}
                </span>
              );
            })}
            <span aria-hidden className="scrim absolute inset-0" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={preview.key}
                className="relative block"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease }}
              >
                <span className="mt-2 block font-display text-2xl font-semibold leading-tight tracking-tight">{preview.title}</span>
                {preview.text && <span className="mt-1.5 block text-sm text-mist">{preview.text}</span>}
                <span className="mt-3 inline-flex items-center gap-2 text-sm text-mist group-hover:text-chalk">
                  {preview.cta} <ArrowIcon className="size-4 text-accent transition-transform group-hover:translate-x-1" />
                </span>
              </motion.span>
            </AnimatePresence>
          </Link>
        </div>

        <div className="border-t border-line">
          <div className="container-x flex items-center justify-between py-4 text-sm">
            <Link href="/services" className="group inline-flex items-center gap-2 font-medium text-ink">
              All services <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="group inline-flex items-center gap-2 text-muted hover:text-ink">
              Have a brief? <span className="font-medium text-ink">Start a project</span>
              <ArrowIcon className="size-4 text-ink transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.div>
    );
  },
);
