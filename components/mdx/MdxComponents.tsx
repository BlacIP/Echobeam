import Image from "next/image";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

function Gallery({ images, featureFirst = false }: { images: { src: string; alt: string }[]; featureFirst?: boolean }) {
  return (
    <div className={`my-12 grid gap-4 ${featureFirst ? "sm:grid-cols-[3fr_2fr]" : "sm:grid-cols-2"}`}>
      {images.map((img) => (
        <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-paper">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

function ImageFull({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="my-12">
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-paper">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover" />
      </div>
      {caption && <figcaption className="text-sm mt-3 text-muted">{caption}</figcaption>}
    </figure>
  );
}

function Quote({ author, children }: { author: string; children: ReactNode }) {
  return (
    <figure className="my-14 border-t-2 border-ink pt-8">
      <blockquote className="t-h3 max-w-[28ch]">“{children}”</blockquote>
      <figcaption className="text-sm mt-5 text-muted">{author}</figcaption>
    </figure>
  );
}

export const mdxComponents = {
  ProjectChapter: ({ title, children }: { title: string; children: ReactNode }) => (
    <section className="grid gap-5 border-t border-line pt-7 md:grid-cols-12 md:gap-10 md:pt-10">
      <h2 className="t-h2 max-w-[16ch] md:col-span-5">{title}</h2>
      <div className="max-w-[62ch] self-end md:col-span-6 md:col-start-7 [&>p:last-child]:mb-0">{children}</div>
    </section>
  ),
  h2: (p: ComponentPropsWithoutRef<"h2">) => <h2 className="t-h3 mb-5 mt-14 first:mt-0" {...p} />,
  h3: (p: ComponentPropsWithoutRef<"h3">) => <h3 className="t-lead mb-3 mt-10" {...p} />,
  p: (p: ComponentPropsWithoutRef<"p">) => <p className="t-body mb-5 text-muted" {...p} />,
  ul: (p: ComponentPropsWithoutRef<"ul">) => <ul className="mb-6 border-b border-line" {...p} />,
  li: (p: ComponentPropsWithoutRef<"li">) => <li className="t-body border-t border-line py-3" {...p} />,
  a: (p: ComponentPropsWithoutRef<"a">) => <a className="underline decoration-accent decoration-2 underline-offset-4" {...p} />,
  strong: (p: ComponentPropsWithoutRef<"strong">) => <strong className="font-semibold text-ink" {...p} />,
  Gallery,
  ImageFull,
  Quote,
};
