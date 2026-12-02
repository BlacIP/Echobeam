import type { ReactNode } from "react";
import { Eyebrow, SelectionFrame, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/** Light page header for inner pages: eyebrow + two-tone h1 in a selection frame + intro. */
export function PageHeader({ eyebrow, lead, follow, intro, children }: { eyebrow: string; lead: string; follow: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative z-10 pb-16 pt-36 md:pb-24 md:pt-48">
      <div className="container-x">
        <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>
        <Reveal index={1}>
          <SelectionFrame className="mt-6 inline-block px-5 py-4 md:px-8 md:py-6">
            <TwoTone as="h1" lead={lead} follow={follow} className="t-display max-w-[16ch]" />
          </SelectionFrame>
        </Reveal>
        {intro && (
          <Reveal index={2}>
            <p className="t-lead mt-10 max-w-2xl text-muted">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
