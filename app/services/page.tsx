import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceRows } from "@/components/sections/ServiceRows";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Services",
  description: "Brand strategy and identity, websites, digital products, campaigns, events, merch and corporate gifting — one studio in Lagos.",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        lead="One studio."
        follow="Every touchpoint."
        intro="We design it, produce it and deliver it. Take one service, or let us handle the whole journey from strategy to the last delivery."
      />
      <ServiceRows lead="Four disciplines." follow="Two specialities." showPackagesLink showMobileDescriptions />
      <ClosingCTA />
    </>
  );
}
