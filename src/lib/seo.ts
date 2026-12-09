import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata with matching canonical, Open Graph and Twitter tags. */
export function pageMeta({
  title,
  description,
  path,
  og = "default",
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  og?: string;
  noindex?: boolean;
}): Metadata {
  const image = { url: `/og/${og}.jpg`, width: 1200, height: 630, alt: `${title} | ${site.name}` };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image], type: "website", siteName: site.name, locale: "en_US" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
