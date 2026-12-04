import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { notes } from "@/content/notes";
import { PageHeader } from "@/components/sections/PageHeader";

const intro = "Case studies, process and observations from the studio.";

export const metadata = pageMetadata({
  path: "/notes", title: "Our notes", description: intro,
  image: notes[0] && { src: notes[0].image, alt: notes[0].alt },
});

export default function NotesPage() {
  return <>
    <PageHeader lead="Our" follow="notes." intro={intro} compactBelow />
    <div className="container-x relative pb-24">
    <ul className="border-b border-line">
      {notes.map(n => <li key={n.slug} className="border-t border-line py-8">
        <Link href={`/notes/${n.slug}`} className="group grid items-center gap-8 md:grid-cols-2">
          <div className="relative self-center overflow-hidden rounded-3xl">
            <Image data-project={n.work.slug} src={n.image} alt={n.alt} width={1000} height={660} sizes="(min-width: 768px) 48vw, 100vw" className="aspect-[3/2] w-full object-cover" />
          </div>
          <div><h2 className="t-h2">{n.title}</h2><p className="t-body mt-5 max-w-lg text-muted">{n.summary}</p></div>
        </Link>
      </li>)}
    </ul>
    </div>
  </>;
}
