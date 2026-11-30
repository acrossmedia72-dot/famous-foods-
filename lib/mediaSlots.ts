/** Stable ids for every media slot on the site. Fill paths in data/media.ts. */
export type Ratio = "16:9" | "4:5" | "1:1" | "3:4" | "21:9" | "4:3";
export type SlotType = "image" | "video";

const up = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const productSlot = (slug: string, n: 1 | 2 | 3 | 4 = 1) => `PRODUCT-${up(slug)}-${n}`;
export const recipeSlot = (slug: string) => `RECIPE-${up(slug)}`;
export const clientSlot = (i: number) => `CLIENT-${String(i + 1).padStart(2, "0")}`;
export const categorySlot = (id: string) => ({
  "ginger-garlic-paste": "CAT-GGP", birista: "CAT-BIRISTA", "veg-masalas": "CAT-VEG-MASALA", "non-veg-masalas": "CAT-NONVEG-MASALA",
  pickles: "CAT-PICKLES", ghee: "CAT-GHEE", "chai-patti": "CAT-CHAI", combos: "CAT-COMBOS",
} as Record<string, string>)[id] || `CAT-${up(id)}`;
