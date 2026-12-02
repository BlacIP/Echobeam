import Image from "next/image";
import Link from "next/link";
import { Button, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { WorkCard } from "@/components/sections/WorkCard";
import type { Service } from "@/content/services";
import type { Package } from "@/content/packages";
import type { WorkMeta } from "@/lib/work";

type Props = { steps: Service["steps"]; related: WorkMeta[]; pkg?: Package; others: Service[] };

export function GiftingDetails({ steps, related, pkg, others }: Props) {
  return (
    <>
      <section className="relative z-10 bg-ink py-20 text-chalk md:py-28">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="space-y-6 lg:col-span-5">
              <TwoTone lead="From packing" follow="to delivery." tone="dark" breakLine />
            </Reveal>
            <ol className="divide-y divide-chalk/20 border-y border-chalk/20 lg:col-span-7">
              {steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr] items-baseline gap-x-3 gap-y-2 py-5 md:grid-cols-[2rem_1fr_1.3fr]">
                  <span className="text-sm text-mist">0{i + 1}</span>
                  <h3 className="t-h3">{step.title}</h3>
                  <p className="col-start-2 text-mist md:col-start-3">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Image src="/images/merch-selection/batch-open-kit.webp" alt="An open presentation box with matching navy gift bags behind it" width={736} height={460} sizes="(min-width: 640px) 50vw, 100vw" className="mx-auto h-auto w-full max-w-[736px] rounded-3xl" />
            <Image src="/images/merch-selection/batch-gift-bags.webp" alt="Finished navy gift bags lined up for delivery" width={736} height={460} sizes="(min-width: 640px) 50vw, 100vw" className="mx-auto h-auto w-full max-w-[736px] rounded-3xl" />
          </div>
        </div>
      </section>
      <section className="relative z-10 py-20 md:py-28">
        <div className="container-x">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {related.length > 0 && <div className="space-y-6 lg:col-span-7">
              {related.map(work => <WorkCard key={work.slug} work={work} />)}
            </div>}
            {pkg && <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-paper p-7 md:p-10">
                <p className="text-sm text-muted">{pkg.tag}</p>
                <h2 className="t-h2 mt-4">{pkg.name}</h2>
                <p className="mt-3 text-muted">{pkg.for}</p>
                <ul className="my-7 border-b border-line">
                  {pkg.includes.map(item => <li className="border-t border-line py-3" key={item}>{item}</li>)}
                </ul>
                <Button href={`/packages#${pkg.slug}`}>View package</Button>
              </div>
            </div>}
          </div>
          <nav aria-label="Explore more services" className="mt-14 flex flex-wrap items-baseline gap-x-8 gap-y-4 border-t border-line pt-6">
            {others.map(s => <Link key={s.slug} href={`/services/${s.slug}`} className="underline-offset-4 hover:underline">{s.title}</Link>)}
          </nav>
        </div>
      </section>
    </>
  );
}
