import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { ServiceRows } from "@/components/sections/ServiceRows";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { getAllWork } from "@/lib/work";

import { site } from "@/content/site";

export const metadata = pageMetadata({
  path: "/", title: `${site.name} — Brand studio in Lagos, Nigeria`, description: site.description,
});

export default async function HomePage() {
  const featured = (await getAllWork()).filter((w) => w.featured);
  const leadIndex = featured.findIndex((w) => w.slug === "credo-developer");
  if (leadIndex > 0) {
    const [credo] = featured.splice(leadIndex, 1);
    featured.unshift(credo);
  }
  return (
    <>
      <Hero />
      <FeaturedWork items={featured} />
      <ServiceRows showPackagesLink />
      <Intro />
      <ClosingCTA />
    </>
  );
}
