"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { cx } from "@/components/ui/primitives";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-bone/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" aria-label="Echobeam home" className="shrink-0">
          <Image src="/logo-dark.svg" alt="echobeam" width={143} height={20} priority />
        </Link>

        <nav aria-label="Main" className="hidden items-center md:flex">
          <ul className="flex items-center border border-ink/15">
            {site.nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="border-r border-ink/15 last:border-r-0">
                  <Link
                    href={item.href}
                    className={cx(
                      "block px-4 py-1.5 text-sm transition-colors",
                      active ? "bg-ink text-chalk" : "text-ink hover:bg-paper",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 bg-ink px-4 py-2 text-sm font-medium text-chalk transition-colors hover:bg-ink-2 md:inline-flex"
          >
            <span aria-hidden className="size-1.5 bg-accent" />
            Start a project
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center border border-ink/20 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span className={cx("absolute left-0 h-[1.5px] w-4 bg-ink transition-transform", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cx("absolute left-0 h-[1.5px] w-4 bg-ink transition-transform", open ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink text-chalk md:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex flex-col gap-1 pb-10 pt-8">
          {[...site.nav, { label: "Contact", href: "/contact" }].map((item, i) => (
            <Link key={item.href} href={item.href} className="flex items-baseline gap-4 border-b border-chalk/10 py-4">
              <span className="eyebrow text-mist">0{i + 1}</span>
              <span className="t-h3">{item.label}</span>
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-1 text-mist">
            <a href={site.contact.phoneHref}>{site.contact.phone}</a>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
