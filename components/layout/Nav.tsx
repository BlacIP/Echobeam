"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { childrenOf, pillars } from "@/content/services";
import { cx } from "@/components/ui/primitives";
import { MegaMenu } from "./MegaMenu";

const MEGA_ID = "mega-services";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [mega, setMega] = useState(false); // desktop services panel
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLLIElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pointerType = useRef<string>("");

  // Close everything on navigation
  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Hover intent: small delay so the panel doesn't flicker as the cursor passes
  const hoverOpen = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(true), 90);
  }, []);
  const hoverClose = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(false), 160);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Escape closes and returns focus; clicks outside close
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        triggerRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !wrapRef.current?.contains(t)) setMega(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [mega]);

  // Close when keyboard focus leaves the trigger + panel
  const onBlurWithin = (e: React.FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (next && (panelRef.current?.contains(next) || wrapRef.current?.contains(next))) return;
    setMega(false);
  };

  // Down arrow from the Services link or chevron opens the panel and moves into it
  const openWithArrow = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    clearTimeout(timer.current);
    setMega(true);
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus());
  };

  const servicesActive = pathname === "/services" || pathname.startsWith("/services/");

  return (
    <header className="fixed inset-x-0 top-0 z-50" onBlur={onBlurWithin}>
      {/* Blur lives on its own layer: a backdrop-filter on <header> would trap the fixed overlays below */}
      <div aria-hidden className="absolute inset-0 border-b border-ink/10 bg-bone/85 backdrop-blur-md" />

      <div className="container-x relative flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" aria-label="Echobeam home" className="shrink-0">
          <Image src="/logo-dark.svg" alt="echobeam" width={143} height={20} priority />
        </Link>

        <nav aria-label="Main" className="hidden items-center md:flex">
          <ul className="flex items-center border border-ink/15">
            {site.nav.map((item) => {
              if (item.href === "/services") {
                return (
                  <li
                    key={item.href}
                    ref={wrapRef}
                    className={cx(
                      "flex items-stretch border-r border-ink/15 transition-colors",
                      servicesActive || mega ? "bg-ink text-chalk" : "text-ink hover:bg-paper",
                    )}
                    onPointerEnter={hoverOpen}
                    onPointerLeave={hoverClose}
                  >
                    {/* The word goes to the overview page; hover (or the chevron) opens the panel */}
                    <Link
                      href="/services"
                      onKeyDown={openWithArrow}
                      className="flex items-center py-1.5 pl-4 pr-1.5 text-sm"
                    >
                      {item.label}
                    </Link>
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-label={mega ? "Hide services menu" : "Show services menu"}
                      aria-expanded={mega}
                      aria-controls={MEGA_ID}
                      onPointerDown={(e) => (pointerType.current = e.pointerType)}
                      onClick={() => {
                        clearTimeout(timer.current);
                        // A mouse has already opened it on hover, so a click shouldn't close it again
                        if (pointerType.current === "mouse") setMega(true);
                        else setMega((v) => !v);
                        pointerType.current = "";
                      }}
                      onKeyDown={openWithArrow}
                      className="flex items-center py-1.5 pl-1 pr-3.5"
                    >
                      <svg aria-hidden viewBox="0 0 12 12" className={cx("size-2.5 transition-transform duration-200", mega && "rotate-180")}>
                        <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </li>
                );
              }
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

      {/* Desktop mega menu + dimmed page behind it */}
      <AnimatePresence>
        {mega && (
          <>
            <motion.div
              key="scrim"
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 bottom-0 top-[4.5rem] -z-10 hidden bg-ink/30 md:block"
              onClick={() => setMega(false)}
            />
            <MegaMenu key="panel" ref={panelRef} id={MEGA_ID} onPointerEnter={hoverOpen} onPointerLeave={hoverClose} />
          </>
        )}
      </AnimatePresence>

      <MobileMenu open={open} />
    </header>
  );
}

function MobileMenu({ open }: { open: boolean }) {
  const [services, setServices] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) setServices(false);
  }, [open]);

  const links = site.nav.filter((i) => i.href !== "/services");

  return (
    <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink text-chalk md:hidden">
      <nav aria-label="Mobile" className="container-x flex flex-col pb-10 pt-6">
        <div className="border-b border-chalk/10">
          <button
            type="button"
            aria-expanded={services}
            aria-controls="mobile-services"
            onClick={() => setServices((v) => !v)}
            className="flex w-full items-baseline justify-between gap-4 py-4 text-left"
          >
            <span className="t-h3">Services</span>
            <span aria-hidden className="relative block size-3 self-center">
              <span className="absolute left-0 top-1/2 h-[1.5px] w-3 -translate-y-1/2 bg-accent" />
              <span className={cx("absolute left-0 top-1/2 h-[1.5px] w-3 -translate-y-1/2 bg-accent transition-transform", !services && "rotate-90")} />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {services && (
              <motion.ul
                id="mobile-services"
                initial={reduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
                className="overflow-hidden"
              >
                {pillars.map((p) => (
                  <li key={p.slug} className="pb-3">
                    <Link href={`/services/${p.slug}`} className="flex items-baseline gap-3 py-1.5">
                      <span className="text-sm text-mist">{p.number}</span>
                      <span className="text-lg font-medium">{p.title}</span>
                    </Link>
                    {childrenOf(p.slug).map((c) => (
                      <Link key={c.slug} href={`/services/${c.slug}`} className="flex items-center gap-2 py-1.5 pl-8 text-chalk/80">
                        <span aria-hidden className="font-mono text-mist">↳</span>
                        {c.title}
                      </Link>
                    ))}
                  </li>
                ))}
                <li className="pb-5 pt-1">
                  <Link href="/services" className="text-sm text-accent">All services →</Link>
                </li>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {[...links, { label: "Contact", href: "/contact" }].map((item) => (
          <Link key={item.href} href={item.href} className="border-b border-chalk/10 py-4">
            <span className="t-h3">{item.label}</span>
          </Link>
        ))}

        <Link href="/contact" className="mt-8 inline-flex items-center justify-center gap-3 bg-chalk px-6 py-3.5 font-medium text-ink">
          <span aria-hidden className="size-2 bg-ink" />
          Start a project
        </Link>
        <div className="mt-8 flex flex-col gap-1 text-mist">
          <a href={site.contact.phoneHref}>{site.contact.phone}</a>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </div>
      </nav>
    </div>
  );
}
