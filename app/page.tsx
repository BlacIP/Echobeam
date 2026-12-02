import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { ServiceRows } from "@/components/sections/ServiceRows";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { HighlightBand } from "@/components/sections/HighlightBand";
import { PackageCards } from "@/components/sections/PackageCards";
import { Sectors } from "@/components/sections/Sectors";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { pillars } from "@/content/services";
import { packages } from "@/content/packages";
import { getAllWork } from "@/lib/work";

export default async function HomePage() {
  const featured = (await getAllWork()).filter((w) => w.featured);
  return (
    <>
      <Hero />
      <Intro />
      <ServiceRows services={pillars} />
      <FeaturedWork items={featured} />
      <HighlightBand />
      <PackageCards items={packages} />
      <Sectors />
      <ClosingCTA />
    </>
  );
}
