import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/admin/", "/checkout", "/order-success", "/order-failed", "/api/", "/wishlist"] }], sitemap: new URL("/sitemap.xml", siteConfig.url).toString() };
}
