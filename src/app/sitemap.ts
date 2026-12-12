import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/lookbook", "/story", "/how-to-order"].map((p) => ({ url: `${site.url}${p}` }));
  return [...pages, ...products.map((p) => ({ url: `${site.url}/shop/${p.slug}` }))];
}
