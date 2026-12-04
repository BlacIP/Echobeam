import Link from "next/link";
import { TwoTone } from "@/components/ui/primitives";
import { getPackage } from "@/content/packages";
import type { Service } from "@/content/services";

export function ServicePackage({ service }: { service: Service }) {
  const pkg = getPackage(service.packageSlug);
  if (!pkg) return null;
  const { lead, follow, text } = service.packageIntro;

  return (
    <section id="package" className="relative z-10 scroll-mt-20 bg-paper py-16 md:py-24">
      <div className="container-x grid gap-6 md:grid-cols-2 md:items-start">
        <TwoTone lead={lead} follow={follow} />
        <div className="max-w-lg space-y-5">
          <p className="t-body text-muted">{text}</p>
          <Link href={`/packages#${pkg.slug}`} className="inline-block font-medium underline underline-offset-4">
            Explore {pkg.name} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
