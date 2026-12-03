import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/app/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/services";
import { getPackage } from "@/content/packages";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description: "Tell us about your project. Echobeam — brand studio, 103 Bajulaye Road, Shomolu, Lagos.",
});

type Props = { searchParams: Promise<{ service?: string; package?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { service, package: pkgSlug } = await searchParams;
  const pkg = pkgSlug ? getPackage(pkgSlug) : undefined;

  return (
    <>
      <PageHeader lead="Let’s build" follow="something." intro="Tell us a little about your project and we’ll get back to you within one working day." />
      <section className="relative z-10 pb-24 md:pb-36">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm
              services={services.map((s) => ({ slug: s.slug, title: s.title }))}
              defaultService={service}
              defaultPackage={pkg?.name}
            />
          </Reveal>
          <Reveal index={1} className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-10 border-t-2 border-ink pt-6">
              <div>
                <p className="text-sm text-muted">Talk to us</p>
                <a href={site.contact.phoneHref} className="t-lead mt-3 block hover:text-muted">{site.contact.phone}</a>
                <a href={`mailto:${site.contact.email}`} className="t-lead block hover:text-muted">{site.contact.email}</a>
              </div>
              <div>
                <p className="text-sm text-muted">WhatsApp & Instagram</p>
                <a href={site.contact.whatsappHref} target="_blank" rel="noreferrer" className="t-lead mt-3 block hover:text-muted">Chat on WhatsApp</a>
                <a href={site.contact.instagramHref} target="_blank" rel="noreferrer" className="t-lead block hover:text-muted">{site.contact.instagram}</a>
              </div>
              <div>
                <p className="text-sm text-muted">Studio</p>
                <address className="t-lead mt-3 not-italic">
                  {site.contact.address.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
