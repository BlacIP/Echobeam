import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { WorkGrid } from "@/app/work/WorkGrid";
import { getAllWork } from "@/lib/work";

const intro = "From printed keepsakes to live events.";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Our projects",
  image: { src: "/images/work/credo-developer/room.webp", alt: "The room set up for Credo’s developer meetup in Lagos" },
  description: `${intro} Explore Echobeam’s projects for eTranzact, the Onitiri family and Credo.`,
});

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
