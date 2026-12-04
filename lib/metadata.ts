import type { Metadata } from "next";
import { site } from "@/content/site";

type PageDetails = {
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string; width?: number; height?: number };
  type?: "website" | "article";
};

export function pageMetadata({
  path, title, description, type = "website",
  image = { src: "/images/echobeam-share.png", alt: "Echobeam wordmark on an ink background", width: 1200, height: 630 },
}: PageDetails): Metadata {
  const pageTitle = path === "/" ? title : `${title} · ${site.name}`;
  const url = new URL(path, site.url).href;
  const images = [{ url: new URL(image.src, site.url).href, alt: image.alt, width: image.width, height: image.height }];
  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type, url, siteName: site.name, locale: "en_NG", title: pageTitle, description, images },
    twitter: { card: "summary_large_image", title: pageTitle, description, images },
  };
}
