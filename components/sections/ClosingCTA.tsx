import Image from "next/image";
import { Button } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function ClosingCTA({ href = "/contact", label = "Start a project" }: { href?: string; label?: string }) {
  return (
    <section className="relative z-10 overflow-hidden bg-ink text-chalk">
      <Image
        src="/images/stock/lagos-lagoon-dusk.jpg"
        alt="Lagos Lagoon and city lights at dusk"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="scrim absolute inset-0" />
      <div className="container-x relative flex min-h-[44rem] flex-col justify-end pb-14 pt-40 md:min-h-[52rem] md:pb-20">
        <Reveal>
          <h2 className="t-display">
            Let’s build <span className="text-accent">something.</span>
          </h2>
        </Reveal>
        <Reveal index={1} className="mt-12 grid gap-10 border-t border-chalk/20 pt-8 md:grid-cols-4">
          <div>
            <p className="text-sm text-accent">Talk to us</p>
            <a href={site.contact.phoneHref} className="mt-3 block t-body hover:text-accent">{site.contact.phone}</a>
            <a href={`mailto:${site.contact.email}`} className="block t-body hover:text-accent">{site.contact.email}</a>
          </div>
          <div>
            <p className="text-sm text-accent">Online</p>
            <a href={site.contact.instagramHref} target="_blank" rel="noreferrer" className="mt-3 block t-body hover:text-accent">{site.contact.instagram}</a>
            <a href={site.contact.whatsappHref} target="_blank" rel="noreferrer" className="block t-body hover:text-accent">WhatsApp</a>
          </div>
          <div>
            <p className="text-sm text-accent">Studio</p>
            <p className="mt-3 t-body">{site.contact.address.slice(0, 2).join(", ")}</p>
          </div>
          <div className="flex items-end md:justify-end">
            <Button href={href} variant="light">{label}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
