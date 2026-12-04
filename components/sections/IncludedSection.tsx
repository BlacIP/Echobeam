import type { ReactNode } from "react";
import { TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const includedList = "grid border-b border-line sm:grid-cols-2 sm:gap-x-10";
export const includedRow = "t-body border-t border-line py-4";

export function IncludedSection({ children, id, heading = { lead: "Everything", follow: "you need." } }: {
  children: ReactNode;
  id?: string;
  heading?: { lead: string; follow: string };
}) {
  return (
    <section id={id} className="relative z-10 scroll-mt-20 py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <Reveal index={1}><TwoTone {...heading} className="t-h2" breakLine /></Reveal>
        </div>
        <Reveal index={1} className="lg:col-span-8">{children}</Reveal>
      </div>
    </section>
  );
}
