import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { notes } from "@/content/notes";

export const metadata = pageMetadata({
  path: "/notes", title: "Notes", description: "Case studies, process and observations from the studio.",
  image: notes[0] && { src: notes[0].image, alt: notes[0].alt },
});

export default function NotesPage() {
  return <section className="container-x relative pb-24 pt-36">
    <h1 className="t-display">Notes.</h1>
    <p className="t-lead mt-6 max-w-xl text-muted">Case studies, process and observations from the studio.</p>
    <ul className="mt-16 border-b border-line">
      {notes.map(n => <li key={n.slug} className="border-t border-line py-8">
        <Link href={`/notes/${n.slug}`} className="group grid items-center gap-8 md:grid-cols-2">
          <div className="relative self-center overflow-hidden rounded-3xl">
            <Image data-project={n.work.slug} src={n.image} alt={n.alt} width={1000} height={660} sizes="(min-width: 768px) 48vw, 100vw" className="aspect-[3/2] w-full object-cover" />
          </div>
          <div><h2 className="t-h2">{n.title}</h2><p className="t-body mt-5 max-w-lg text-muted">{n.summary}</p></div>
        </Link>
      </li>)}
    </ul>
  </section>;
}
