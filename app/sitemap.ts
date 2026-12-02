import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { getAllWork } from "@/lib/work";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const work = await getAllWork();
  const now = new Date();
  const paths = [
    "",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/work",
    ...work.map((w) => `/work/${w.slug}`),
    "/packages",
    "/about",
    "/contact",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: now }));
}
