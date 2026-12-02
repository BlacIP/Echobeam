import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, Eyebrow } from "@/components/ui/primitives";
import { Reveal, Settle } from "@/components/ui/Reveal";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { mdxComponents } from "@/components/mdx/MdxComponents";
import { getService } from "@/content/services";
import { getAllWork, getWork } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllWork()).map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) return {};
  return {
    title: `${work.meta.client} — ${work.meta.title}`,
    description: work.meta.summary,
    openGraph: { images: [{ url: work.meta.cover, alt: work.meta.coverAlt }] },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) notFound();
  const { meta, Content } = work;

  const all = await getAllWork();
  const idx = all.findIndex((w) => w.slug === slug);
  const next = all[(idx + 1) % all.length];

  const facts = [
    { label: "Client", value: meta.client },
    { label: "Sector", value: meta.sector },
    { label: "Year", value: String(meta.year) },
    { label: "Services", value: meta.services.map((s) => getService(s)?.title).join(", ") },
  ];

  return (
    <>
      <section className="relative z-10 flex min-h-[90svh] items-end overflow-hidden bg-ink text-chalk">
        <Settle className="absolute inset-0">
          <Image src={meta.cover} alt={meta.coverAlt} fill priority sizes="100vw" className="object-cover" />
        </Settle>
        <div aria-hidden className="scrim absolute inset-0" />
        <div className="container-x relative pb-14 pt-32 md:pb-20">
          <Reveal><p className="eyebrow text-accent">Case study · {meta.client}</p></Reveal>
          <Reveal index={1}><h1 className="t-display mt-6 max-w-[16ch]">{meta.title}</h1></Reveal>
          <Reveal index={2}><p className="t-lead mt-6 max-w-2xl text-mist">{meta.summary}</p></Reveal>
        </div>
      </section>

      <section className="relative z-10 border-b border-line">
        <dl className="container-x grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="eyebrow text-muted">{f.label}</dt>
              <dd className="mt-2 font-display text-lg font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <article className="relative z-10 py-20 md:py-28">
        <div className="container-x grid lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-3">
            <Content components={mdxComponents} />
          </div>
        </div>
      </article>

      {next && next.slug !== slug && (
        <section className="relative z-10 border-t border-line">
          <Link href={`/work/${next.slug}`} className="container-x group flex items-center justify-between gap-6 py-14">
            <div>
              <Eyebrow>Next project</Eyebrow>
              <p className="t-h2 mt-4">{next.client}</p>
            </div>
            <ArrowIcon className="size-10 transition-transform group-hover:translate-x-2" />
          </Link>
        </section>
      )}

      <ClosingCTA />
    </>
  );
}
