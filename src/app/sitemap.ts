import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-09");
  return ["/", "/services/", "/our-work/", "/about/", "/faq/", "/estimate/", "/privacy/"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified,
  }));
}
