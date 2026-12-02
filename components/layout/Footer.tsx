import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { pillars } from "@/content/services";

export function Footer() {
  return (
    <footer className="relative z-10 bg-ink text-chalk">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Image src="/logo-light.svg" alt="echobeam" width={172} height={24} />
          <p className="t-body mt-6 max-w-xs text-mist">{site.tagline}</p>
        </div>

        <div className="md:col-span-2">
          <p className="eyebrow text-accent">Services</p>
          <ul className="mt-4 space-y-2 text-mist">
            {pillars.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-chalk">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="eyebrow text-accent">Studio</p>
          <ul className="mt-4 space-y-2 text-mist">
            {[...site.nav.slice(1), { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-chalk">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-accent">Talk to us</p>
          <ul className="mt-4 space-y-2 text-mist">
            <li><a href={site.contact.phoneHref} className="hover:text-chalk">{site.contact.phone}</a></li>
            <li><a href={`mailto:${site.contact.email}`} className="hover:text-chalk">{site.contact.email}</a></li>
            <li><a href={site.contact.instagramHref} className="hover:text-chalk" target="_blank" rel="noreferrer">{site.contact.instagram}</a></li>
            <li className="pt-2">{site.contact.address.join(", ")}</li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col justify-between gap-2 border-t border-chalk/10 py-6 text-sm text-mist md:flex-row">
        <p>© {new Date().getFullYear()} Echobeam. All rights reserved.</p>
        <Link href="/privacy" className="hover:text-chalk">Privacy</Link>
      </div>
    </footer>
  );
}
