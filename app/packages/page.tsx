import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { PackageCards } from "@/components/sections/PackageCards";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Eyebrow, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { packages } from "@/content/packages";

export const metadata: Metadata = {
  title: "Packages",
  description: "Brand Starter, Brand Launch, Brand Partner and Gifting Partner — clear ways to work with Echobeam, or any service as a one-off project.",
};

const faqs = [
  { q: "Can I just do one thing?", a: "Yes. Every service is available as a one-off project, quoted per job." },
  { q: "How do monthly packages work?", a: "We agree a monthly scope and priorities, then work as an extension of your team, with a regular check-in." },
  { q: "Can packages be adjusted?", a: "Always. Packages are a starting point; we tailor the scope to your goals and budget." },
];

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Packages"
        lead="Clear scope."
        follow="No guesswork."
        intro="Four ways to work with us, from a fast brand start to a monthly partnership. Prices are quoted to your scope."
      />
      <PackageCards items={packages} showHeader={false} />
      <section className="relative z-10 py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Reveal><Eyebrow>Questions</Eyebrow></Reveal>
            <Reveal index={1}><TwoTone lead="Good to" follow="know." breakLine /></Reveal>
          </div>
          <dl className="border-b border-line lg:col-span-8">
            {faqs.map((f, i) => (
              <Reveal key={f.q} index={i} className="grid gap-2 border-t border-line py-6 md:grid-cols-2 md:gap-10">
                <dt className="t-lead">{f.q}</dt>
                <dd className="t-body text-muted">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
