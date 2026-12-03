import { site } from "@/content/site";

export function ClientMarquee() {
  return (
    <div className="overflow-hidden border-y border-chalk/10 bg-ink py-8">
      <div className="flex w-max animate-marquee gap-16 pr-16" aria-label={`Clients: ${site.clients.join(", ")}`}>
        {[...site.clients, ...site.clients].map((client, index) => (
          <span key={`${client}-${index}`} aria-hidden={index >= site.clients.length} className="t-h3 whitespace-nowrap text-chalk/90">
            {client}
          </span>
        ))}
      </div>
    </div>
  );
}
