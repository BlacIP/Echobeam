import type { Metadata } from "next";
import { site } from "@/content/site";

type PageDetails = {
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
  type?: "website" | "article";
};

export function pageMetadata({
  path, title, description, type = "website",
  image = { src: "/images/hero/launch-stage.jpg", alt: "A speaker on stage at a brand launch" },
}: PageDetails): Metadata {
  const pageTitle = path === "/" ? title : `${title} · ${site.name}`;
  const url = new URL(path, site.url).href;
  const images = [{ url: new URL(image.src, site.url).href, alt: image.alt }];
  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type, url, siteName: site.name, locale: "en_NG", title: pageTitle, description, images },
    twitter: { card: "summary_large_image", title: pageTitle, description, images },
  };
}
