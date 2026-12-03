import type { ReactNode } from "react";
import { SelectionFrame, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/** Light page header for inner pages: two-tone h1 in a selection frame + intro. */
export function PageHeader({ lead, follow, intro, children, compactBelow = false }: { lead: string; follow: string; intro?: string; children?: ReactNode; compactBelow?: boolean }) {
  return (
    <section className={`relative z-10 pt-36 md:pt-48 ${compactBelow ? "pb-6 md:pb-8" : "pb-16 md:pb-24"}`}>
      <div className="container-x">
        <Reveal index={1}>
          <SelectionFrame className="inline-block px-5 py-4 md:px-8 md:py-6">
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
