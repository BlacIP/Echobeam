import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceRows } from "@/components/sections/ServiceRows";
import { PackageCards } from "@/components/sections/PackageCards";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { services } from "@/content/services";
import { packages } from "@/content/packages";

export const metadata: Metadata = {
  title: "Services",
  description: "Brand strategy and identity, websites, campaigns, events, merch and corporate gifting — one studio in Lagos.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        lead="One studio."
        follow="Every touchpoint."
        intro="We design it, produce it and deliver it. Take one service, or let us handle the whole journey from strategy to the last delivery."
      />
      <ServiceRows services={services} eyebrow="All services" lead="Six ways" follow="we can help." />
      <PackageCards items={packages} />
      <ClosingCTA />
    </>
  );
}
