import Image from "next/image";
import { Eyebrow, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

const trio = [
  { n: "01", title: "We design it", text: "Strategy, identity, websites and campaigns built around your story." },
  { n: "02", title: "We produce it", text: "Print, merch, signage, video and event builds, made and checked by us." },
  { n: "03", title: "We deliver it", text: "Installed on site, set up at your event, or sent to every door." },
];

export function Intro() {
  return (
    <section className="relative z-10 py-24 md:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-between gap-14 lg:col-span-7">
          <div className="space-y-6">
            <Reveal><Eyebrow>About Echobeam</Eyebrow></Reveal>
            <Reveal index={1}>
              <TwoTone lead="An independent brand studio" follow="in Lagos, Nigeria." />
            </Reveal>
            <Reveal index={2}>
              <p className="t-body max-w-xl text-muted">
                Since {site.founded}, first as {site.formerName}, we’ve helped businesses build brands and bring them to life —{" "}
                <span className="mark text-ink">from the first idea to final delivery.</span>
              </p>
            </Reveal>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {trio.map((t, i) => (
              <Reveal key={t.n} index={i + 2} className="border-t-2 border-ink pt-5">
                <p className="eyebrow text-soft">{t.n}</p>
                <p className="t-h3 mt-2">{t.title}</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal index={1} className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-5">
          <Image
            src="/images/stock/team-collab.jpg"
            alt="Creative team collaborating around a table"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
