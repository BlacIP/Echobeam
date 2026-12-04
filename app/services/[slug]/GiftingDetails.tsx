import Image from "next/image";
import { TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { WorkCard } from "@/components/sections/WorkCard";
import type { Service } from "@/content/services";
import type { WorkMeta } from "@/lib/work";

type Props = { steps: Service["steps"]; related: WorkMeta[] };

export function GiftingDetails({ steps, related }: Props) {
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
      {related.length > 0 && (
        <section className="relative z-10 py-20 md:py-28">
          <div className="container-x grid gap-12 md:grid-cols-2">
            {related.map(work => <WorkCard key={work.slug} work={work} />)}
          </div>
        </section>
      )}
    </>
  );
}
