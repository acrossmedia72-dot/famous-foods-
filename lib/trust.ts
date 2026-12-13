/**
 * Honesty helpers: what may be shown publicly.
 * - Ratings come from products.json only when siteConfig.reviews.showRatings is on;
 *   otherwise only from REAL (non-sample) reviews in data/reviews.json.
 * - Placeholder values (e.g. "[FSSAI_NO]", bare social domains) are hidden.
 */
import reviews from "@/data/reviews.json";
import { siteConfig } from "@/site.config";
import type { Product } from "./types";

export const realReviews = reviews.filter((r) => !r.sample);

export function ratingFor(p: Pick<Product, "id" | "rating" | "reviewCount">): { rating: number; count: number } | null {
  if (siteConfig.reviews.showRatings) return { rating: p.rating, count: p.reviewCount };
  const mine = realReviews.filter((r) => r.productId === p.id);
  if (!mine.length) return null;
  return { rating: Math.round((mine.reduce((s, r) => s + r.rating, 0) / mine.length) * 10) / 10, count: mine.length };
}

/** Store-wide rating for the hero/home line — only when ratings are switched on. */
export function storeRating(): { value: number; count: number } | null {
  if (!siteConfig.reviews.showRatings || siteConfig.aggregateRating.placeholder) return null;
  return { value: siteConfig.aggregateRating.value, count: siteConfig.aggregateRating.count };
}

const isPlaceholder = (v: string) => !v || /^\[.*\]$/.test(v.trim());
const isBareDomain = (url: string) => { try { const u = new URL(url); return u.pathname === "/" || u.pathname === ""; } catch { return true; } };

export const fssaiNumber = (): string | null => (isPlaceholder(siteConfig.fssai) ? null : siteConfig.fssai);
export const socialLinks = () => ([
  { name: "Instagram", url: siteConfig.instagram },
  { name: "Facebook", url: siteConfig.facebook },
  { name: "YouTube", url: siteConfig.youtube },
] as const).filter((l) => !isBareDomain(l.url));

/** Everything in site.config.ts / data that still needs the owner's real value. */
export function listPlaceholders(): string[] {
  const out: string[] = [];
  if (isPlaceholder(siteConfig.fssai)) out.push("site.config.ts → fssai (FSSAI licence number)");
  for (const k of ["instagram", "facebook", "youtube"] as const) if (isBareDomain(siteConfig[k])) out.push(`site.config.ts → ${k} (real profile link)`);
  out.push("site.config.ts → hours (confirm shop timings)");
  out.push("site.config.ts → deliveryFee / codFee / giftWrapFee (confirm)");
  if (siteConfig.aggregateRating.placeholder) out.push("site.config.ts → aggregateRating (sample)");
  if (siteConfig.stats.some((s) => "placeholder" in s && s.placeholder)) out.push("site.config.ts → stats (sample numbers)");
  if (!realReviews.length) out.push("data/reviews.json → only sample reviews (reviews section hidden)");
  return out;
}
