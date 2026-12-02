import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { WorkGrid } from "@/app/work/WorkGrid";
import { services } from "@/content/services";
import { getAllWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected brand, digital, campaign, event, merch and gifting projects by Echobeam.",
};

export default async function WorkPage() {
  const items = await getAllWork();
  const used = new Set(items.flatMap((w) => w.services));
  const filters = services.filter((s) => used.has(s.slug)).map((s) => ({ slug: s.slug, title: s.title }));

  return (
    <>
      <PageHeader eyebrow="Work" lead="Selected" follow="projects." intro="A look at what we’ve designed, produced and delivered for clients across Nigeria." />
      <section className="relative z-10 pb-24 md:pb-36">
        <div className="container-x">
          <WorkGrid items={items} filters={filters} />
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
