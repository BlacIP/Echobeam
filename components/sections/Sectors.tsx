import { Pill, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";
import { ClientMarquee } from "./ClientMarquee";

export function Sectors() {
  return (
    <section className="relative z-10 overflow-hidden bg-ink py-24 text-chalk md:py-32">
      <div className="container-x">
        <Reveal index={1} className="mt-6">
          <TwoTone lead="Brands across" follow="every sector." tone="dark" />
        </Reveal>
        <Reveal index={2}>
          <ul className="mt-12 flex flex-wrap gap-3">
            {site.sectors.map((s) => (
              <li key={s}><Pill tone="dark">{s}</Pill></li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-20">
        <ClientMarquee />
      </div>
    </section>
  );
}
