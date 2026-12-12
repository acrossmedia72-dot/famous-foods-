// Writes data/media.ts (empty paths, keeps any you already filled) and MEDIA-SLOTS.md.
// Run after adding products/recipes/clients:  node scripts/generate-media-slots.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const j = (p) => JSON.parse(readFileSync(new URL(`../data/${p}`, import.meta.url)));
const products = j("products.json"), recipes = j("recipes.json"), clients = j("clients.json"), categories = j("categories.json");
const up = (s) => s.toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const catSlot = { "ginger-garlic-paste": "CAT-GGP", birista: "CAT-BIRISTA", "veg-masalas": "CAT-VEG-MASALA", "non-veg-masalas": "CAT-NONVEG-MASALA", pickles: "CAT-PICKLES", ghee: "CAT-GHEE", "chai-patti": "CAT-CHAI", combos: "CAT-COMBOS" };

const slots = [
  ["HERO-IMAGE", "Home — hero", "image", "4:5", "Bestsellers styled together (ghee jar, ginger garlic paste, masala packs) on a beige surface, soft daylight"],
  ["HOME-KITCHEN", "Home — why Famous Foods", "image", "4:5", "Real kitchen / process photo: masala being roasted or packed in the shop"],
  ...categories.map((c) => [catSlot[c.id], "Home — shop by category · shop menu", "image", "3:4", `${c.name}: moody top-down shot on stone/brass`]),
  ["KIT-BIRYANI", "Home — combo spotlight", "image", "21:9", "Dum biryani pot opened with steam, birista, ghee and masala pack around it"],
  ["STORY-01", "About — from our kitchen to yours (step 1)", "video", "1:1", "Fresh garlic and ginger being ground into paste"],
  ["STORY-02", "About — from our kitchen to yours (step 2)", "video", "1:1", "Sliced onions frying into golden birista"],
  ["STORY-03", "About — from our kitchen to yours (step 3)", "video", "1:1", "Whole spices roasting, then ground into masala"],
    ["WHOLESALE-HERO", "Wholesale — hero", "video", "16:9", "Commercial kitchen: bulk birista and paste being packed in large tubs"],
  ...clients.map((c, i) => [`CLIENT-${String(i + 1).padStart(2, "0")}`, "Wholesale — where our products go", "image", i % 3 === 0 ? "3:4" : i % 3 === 1 ? "1:1" : "4:5", `${c.name}, ${c.area} ${c.city} — photo of the place (only with permission)`]),
  ["ABOUT-SHOP", "About — hero", "image", "16:9", "The Famous Foods shop counter in Naya Nagar, Mira Road"],
  ["ABOUT-FOUNDER", "About — family", "image", "4:5", "Portrait of the founder at the shop"],
  ["ABOUT-NEXTGEN", "About — family", "image", "4:5", "Portrait of the next generation"],
  ["PROCESS-01", "About — how we make it", "image", "1:1", "Sourcing whole spices"],
  ["PROCESS-02", "About — how we make it", "image", "1:1", "Cleaning garlic and ginger"],
  ["PROCESS-03", "About — how we make it", "image", "1:1", "Grinding / frying in small batches"],
  ["PROCESS-04", "About — how we make it", "image", "1:1", "Hygienic packing and sealing"],
  ...Array.from({ length: 4 }, (_, i) => [`CONTACT-SHOP-0${i + 1}`, "Contact — visit our shop", "image", "1:1", "Inside the shop"]),
  ...recipes.map((r) => [`RECIPE-${up(r.slug)}`, `Recipes — ${r.title}`, "image", "4:3", `${r.title}, plated top-down with steam`]),
  ...products.flatMap((p) => [
    [`PRODUCT-${up(p.slug)}-1`, `Product — ${p.name}`, "image", "4:5", "Pack shot on a clean backdrop (also used on cards)"],
    [`PRODUCT-${up(p.slug)}-2`, `Product — ${p.name}`, "image", "4:5", "Product in use / plated"],
    [`PRODUCT-${up(p.slug)}-3`, `Product — ${p.name}`, "image", "4:5", "Close-up texture"],
    [`PRODUCT-${up(p.slug)}-4`, `Product — ${p.name}`, "video", "4:5", "Optional 10s video"],
  ]),
];

let existing = {};
const mediaPath = new URL("../data/media.ts", import.meta.url);
if (existsSync(mediaPath)) {
  const m = readFileSync(mediaPath, "utf8").matchAll(/^\s*"([A-Z0-9-]+)":\s*("(?:[^"\\]|\\.)*"|\{[^}]*\})/gm);
  for (const [, k, v] of m) existing[k] = v;
}
const body = slots.map(([id, page]) => `  "${id}": ${existing[id] ?? '""'}, // ${page}`).join("\n");
writeFileSync(mediaPath, `/**
 * Famous Foods — central media map.
 * Put a file in /public/media/ and write its path here, e.g. "HERO-VIDEO": "/media/hero.mp4".
 * Videos may also take a poster: "HERO-VIDEO": { src: "/media/hero.mp4", poster: "/media/hero.jpg" }
 * Empty string = the futuristic empty slot is shown. Full list with sizes: MEDIA-SLOTS.md
 */
export type MediaValue = string | { src: string; poster?: string };

export const media: Record<string, MediaValue> = {
${body}
};
`);
const md = `# Media slots

Every photo and video on the site is a **media slot**. Empty slots show a styled placeholder; to fill one, put the file in \`public/media/\` and set its path in \`data/media.ts\`.

- Images: JPG/WebP/AVIF, at least 1600px on the long side (product packs 1200×1500).
- Videos: MP4 (H.264), muted, under 4 MB, 6–15 s loops. Add a \`poster\` JPG for each video.
- Keep the stated ratio — layouts never jump when media is added.

| Slot id | Page / section | Type | Ratio | What to shoot |
|---|---|---|---|---|
${slots.map(([id, page, type, ratio, label]) => `| \`${id}\` | ${page} | ${type} | ${ratio} | ${label} |`).join("\n")}

Re-generate this list after adding products, recipes or clients: \`node scripts/generate-media-slots.mjs\` (keeps paths you already filled).
`;
writeFileSync(new URL("../MEDIA-SLOTS.md", import.meta.url), md);
console.log(slots.length, "slots");
