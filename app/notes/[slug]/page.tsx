import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notes } from "@/content/notes";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => notes.find(n => n.slug === slug);
export const dynamicParams = false;
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const n = find((await params).slug);
  if (!n) return {};
  return pageMetadata({
    path: `/notes/${n.slug}`, title: n.title, description: n.summary,
    type: "article", image: { src: n.image, alt: n.alt },
  });
}

export default async function NotePage({ params }: Props) {
  const n = find((await params).slug);
  if (!n) notFound();
  return <article className="container-x relative py-24 md:pt-36">
    <Link href="/notes" className="text-sm text-muted hover:underline">← All notes</Link>
    <h1 className="t-display mt-8 max-w-[18ch]">{n.title}</h1>
    <p className="t-lead my-10 max-w-[55ch]">{n.opening}</p>
    <figure className="my-12">
      <div className="relative overflow-hidden rounded-3xl">
        <Image data-project={n.work.slug} src={n.image} alt={n.alt} width={1600} height={1067} sizes="100vw" className="max-h-[75svh] w-full object-cover" />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{n.caption}</figcaption>
    </figure>
    <div className="max-w-[65ch] space-y-10">
      {n.sections.map(s => <section key={s.title}><h2 className="t-h3">{s.title}</h2><p className="t-body mt-4 text-muted">{s.text}</p></section>)}
      <a href={n.source.href} className="block underline underline-offset-4">{n.source.title}</a>
    </div>
    <Link href={`/work/${n.work.slug}`} className="t-h3 mt-16 block border-t border-line pt-6">View the project: {n.work.title} →</Link>
  </article>;
}
