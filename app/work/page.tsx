import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { WorkGrid } from "@/app/work/WorkGrid";
import { getAllWork } from "@/lib/work";

const intro = "From printed keepsakes to live events.";

export async function generateMetadata(): Promise<Metadata> {
  const [project] = await getAllWork();
  return pageMetadata({
    path: "/work",
    title: "Our projects",
    description: project?.summary ?? "Explore project work from Echobeam, an independent brand studio in Lagos.",
    image: project?.thumbnail ?? (project ? { src: project.cover, alt: project.coverAlt } : undefined),
  });
}

export default async function WorkPage() {
  const items = await getAllWork();
  const spotlight = items.findIndex(work => work.slug === "credo-developer");
  if (spotlight >= 0) {
    const [credo] = items.splice(spotlight, 1);
    items.splice(2, 0, credo);
  }

  return (
    <>
      <PageHeader lead="Our" follow="projects." intro={intro} compactBelow />
      <section className="relative z-10 pb-24 md:pb-36">
        <WorkGrid items={items} />
      </section>
      <ClosingCTA />
    </>
  );
}
