import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/primitives";
import { Intro } from "@/components/sections/Intro";
import { ServiceRows } from "@/components/sections/ServiceRows";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { getAllWork } from "@/lib/work";

import { site } from "@/content/site";

export const metadata = pageMetadata({
  path: "/",
  title: `${site.name} — ${site.tagline}`,
  description: "An independent brand studio in Lagos. We design identities, build websites and digital products, produce campaigns and events, and make branded merchandise.",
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
      <Hero
        image={{ src: "/images/hero/launch-stage.jpg", alt: "Speaker presenting on a designed event stage to a live audience at a brand launch" }}
        heading={<>We build brands and bring them <span className="text-accent">to life.</span></>}
        intro="Strategy, identity, websites, digital products, campaigns, events and branded gifts — designed, produced and delivered by one team."
      >
        <Button href="/contact" variant="light">Start a project</Button>
        <Button href="/work" variant="outline-dark">See our work</Button>
      </Hero>
      <FeaturedWork items={featured} />
      <ServiceRows showPackagesLink />
      <Intro />
      <ClosingCTA />
    </>
  );
}
