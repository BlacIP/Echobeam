import { Eyebrow, Pill, TwoTone } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function Sectors() {
  const marquee = [...site.clients, ...site.clients];
  return (
    <section className="relative z-10 overflow-hidden bg-ink py-24 text-chalk md:py-32">
      <div className="container-x">
        <Reveal><Eyebrow tone="dark">Who we work with</Eyebrow></Reveal>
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

      <div className="mt-20 border-y border-chalk/10 py-8">
        <p className="container-x eyebrow mb-6 text-accent">Selected clients</p>
        <div className="flex w-max animate-marquee gap-16 pr-16" aria-label={`Clients: ${site.clients.join(", ")}`}>
          {marquee.map((c, i) => (
            <span key={`${c}-${i}`} aria-hidden={i >= site.clients.length} className="t-h3 whitespace-nowrap text-chalk/90">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
