import Link from "next/link";
import { ArrowIcon, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function Intro() {
  return (
    <section className="relative z-10 py-24 md:py-36">
      <div className="container-x grid items-end gap-8 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-7">
          <TwoTone lead="An independent brand studio" follow="in Lagos, Nigeria." />
        </Reveal>
        <Reveal index={1} className="md:col-span-5">
          <p className="t-body max-w-md text-muted">
            We started as {site.formerName}, a small design and print studio, in {site.founded}. Today our team works from Shomolu, Lagos.
          </p>
          <Link href="/studio" className="mt-6 inline-flex items-center gap-2 font-medium hover:underline">
            Meet the studio <ArrowIcon className="size-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
