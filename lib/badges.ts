/**
 * One rule for merchandising badges (data-driven, never hand-typed):
 * - "Bestseller": the top BESTSELLER_COUNT retail products by `popularity` in data/products.json
 *   (popularity = sales rank; update it from the dashboard's "units sold").
 * - "New": `addedAt` in data/products.json is within the last NEW_DAYS days.
 * Other badges in products.json (e.g. "Save 15%", "Gift", "Festive") are shown as-is.
 */
import productsData from "@/data/products.json";
import type { Product } from "./types";

export const BESTSELLER_COUNT = 8;
export const NEW_DAYS = 60;

const all = productsData as unknown as Product[];
const bestsellerIds = new Set(all.filter((p) => p.category !== "combos").sort((a, b) => b.popularity - a.popularity).slice(0, BESTSELLER_COUNT).map((p) => p.id));

export function isBestseller(p: Pick<Product, "id">) { return bestsellerIds.has(p.id); }
export function isNew(p: Pick<Product, "addedAt">, now = Date.now()) {
  return !!p.addedAt && now - new Date(p.addedAt + "T00:00:00+05:30").getTime() < NEW_DAYS * 86400000;
}
/** Badges to show for a product, most important first. */
export function badgesFor(p: Product): string[] {
  const out: string[] = [];
  if (isNew(p)) out.push("New");
  if (isBestseller(p)) out.push("Bestseller");
  return [...out, ...p.badges.filter((b) => b !== "New" && b !== "Bestseller")];
}
