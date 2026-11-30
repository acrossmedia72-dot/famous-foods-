import type { MetadataRoute } from "next";
import { categories, products, recipes } from "@/lib/catalog";
import { siteConfig } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, siteConfig.url).toString();
  const now = new Date();
  const statics = ["/", "/shop", "/combos", "/wholesale", "/about", "/recipes", "/contact", "/faqs", "/track-order", "/shipping-policy", "/refund-policy", "/privacy-policy", "/terms"];
  return [
    ...statics.map((p) => ({ url: u(p), lastModified: now, priority: p === "/" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: u(`/shop/${c.id}`), lastModified: now, priority: 0.8 })),
    ...products.map((p) => ({ url: u(`/product/${p.slug}`), lastModified: now, priority: 0.9 })),
    ...recipes.map((r) => ({ url: u(`/recipes/${r.slug}`), lastModified: now, priority: 0.6 })),
  ];
}
