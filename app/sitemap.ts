import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { segments } from "@/lib/segments";
import { isLive, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/earthing-lps",
    "/cables",
    "/fmeg",
    "/solutions",
    "/certificates",
    "/tools",
    "/tools/earthing-calculator",
    "/tools/lps-risk-checklist",
    "/quote",
    "/dealers",
    "/about",
    "/company",
    "/promoters",
    "/contact",
    ...products.map((p) => `/${p.vertical}/${p.slug}`),
    ...segments.map((s) => `/solutions/${s.slug}`),
  ].filter((p) => isLive(p));
  return pages.map((p) => ({ url: `${site.url}${p}` }));
}
