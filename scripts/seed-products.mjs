// Writes data/products.json from the catalogue below. Run: node scripts/seed-products.mjs
// (Hand edits to data/products.json are overwritten when this runs.)
import { writeFileSync } from "node:fs";
// Set a recent date here to show the "New" badge on a product for 30 days, e.g. { "chilli-pickle": "2026-12-20" }.
const ADDED = {};

const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const v = (sku, size, price, mrp, extra = {}) => ({ size, price, mrp, sku, inStock: true, ...extra });
const img = (id) => [`/images/products/${id}.svg`, `/images/products/${id}-use.svg`];

const products = [];

// Catalogue as given by the owner (Dec 2026). Prices marked PLACEHOLDER are estimates to confirm.
products.push({
  id: "ginger-garlic-paste", name: "Ginger Garlic Paste", category: "ginger-garlic-paste", isVeg: true,
  tagline: "Ground fresh, the base of every tadka",
  description: "Fresh ginger and garlic, cleaned and ground in small batches the same morning they are packed. The exact paste our restaurant partners buy by the bucket — smooth, pungent and ready to hit hot oil. The 5kg pack is made for caterers and big families.",
  ingredients: "Fresh ginger, fresh garlic, salt, edible vegetable oil, acidity regulator (owner to confirm)",
  howToUse: ["Heat oil or ghee in a pan.", "Add 1 tbsp paste per 500g of meat or vegetables after the onions turn golden.", "Sauté for 1–2 minutes until the raw smell goes.", "Continue with masala and your main ingredient."],
  shelfLife: "3 months unopened", storage: "Refrigerate after opening. Always use a dry spoon.", serves: "≈ 60 tadkas per kg",
  nutrition: "Per 100g (approx.): Energy 110 kcal · Carbs 18g · Protein 4g · Fat 2g",
  variants: [v("FF-GGP-500", "500g", 120, 140), v("FF-GGP-1K", "1kg", 220, 260), v("FF-GGP-5K", "5kg", 1000, 1300)],
  badges: [], rating: 0, reviewCount: 0, pairsWith: ["golden-birista", "mutton-chicken-biryani-masala", "butter-chicken-masala"], popularity: 98,
});

products.push({
  id: "golden-birista", name: "Fried Onion (Birista)", category: "birista", isVeg: true,
  tagline: "Golden, crispy, ready to layer",
  description: "Thin-sliced onions fried slowly until deep gold and crisp — the birista that makes a dum biryani smell like a wedding kitchen. Saves you 45 minutes and a smoky kitchen. The 5kg pack is made for caterers and big families.",
  ingredients: "Onion, edible vegetable oil",
  howToUse: ["Layer generously between rice and gravy in biryani.", "Crush into korma, nihari or haleem for body and sweetness.", "Sprinkle on dal, raita or pulao to finish."],
  shelfLife: "4 months unopened", storage: "Keep airtight in a cool, dry place. Refrigerate in humid weather.", serves: "500g ≈ 7 biryanis",
  nutrition: "Per 100g (approx.): Energy 590 kcal · Carbs 45g · Protein 6g · Fat 42g",
  variants: [v("FF-BIR-500", "500g", 260, 300), v("FF-BIR-1K", "1kg", 480, 560), v("FF-BIR-5K", "5kg", 2250, 2800)],
  badges: [], rating: 0, reviewCount: 0, pairsWith: ["mutton-chicken-biryani-masala", "pure-desi-cow-ghee", "yakhni-pulav-masala"], popularity: 100,
});

// Non-veg ready-to-cook masalas — all 150g. [name, tagline, popularity, what to cook]
const nonVegMasalas = [
  ["Chicken Angara", "Smoky, fiery, coal-kissed chicken", 88, "chicken"],
  ["Butter Chicken", "Creamy makhani, the real way", 95, "chicken"],
  ["Achari Chicken", "Tangy pickle-spiced chicken", 80, "chicken"],
  ["Afghani Chicken", "Mild, creamy, pepper-white", 84, "chicken"],
  ["Mutton / Chicken Biryani", "Slow-dum spice for a proper biryani", 99, "mutton or chicken"],
  ["Chicken Changezi", "Rich, royal Old Delhi gravy", 79, "chicken"],
  ["Chicken Fry", "Crisp, spicy dry fry", 86, "chicken"],
  ["Chicken Kolhapuri", "Fiery Kolhapuri heat", 82, "chicken"],
  ["Dal Gosht", "Mutton and dal, slow-cooked together", 77, "mutton and chana dal"],
  ["Fish / Prawn Curry", "Coastal tang, Konkan warmth", 81, "fish or prawns"],
  ["Goan Fish / Prawn Fry", "Goan rava-fry masala", 78, "fish or prawns"],
  ["Green Kheema", "Herby green mince, Mumbai style", 76, "mutton or chicken kheema"],
  ["Hyderabadi Green Chicken", "Mint-coriander Hyderabadi gravy", 80, "chicken"],
  ["Kabab", "Tandoor char without a tandoor", 85, "chicken or mutton"],
  ["Chicken Lollipop", "Crisp, red, party-starter lollipops", 83, "chicken lollipops"],
  ["Mutton / Chicken Gravy", "Ghar ka everyday curry", 90, "mutton or chicken"],
  ["White Mutton / Chicken Gravy", "Creamy, mild white gravy", 75, "mutton or chicken"],
  ["Yakhni Pulav", "Fragrant stock-cooked pulav", 87, "mutton or chicken with rice"],
];
const masala = (name, tagline, pop, meat) => {
  const full = `${name} Masala`;
  const id = slugify(full);
  const code = name.replace(/[^A-Za-z]/g, "").slice(0, 5).toUpperCase();
  return {
    id, name: full, category: "non-veg-masalas", isVeg: false,
    tagline,
    description: `A ready-to-cook ${name.toLowerCase()} masala, roasted and ground in small batches from whole spices. Measured so you don't have to — one pack, one pan, restaurant-style ${name.toLowerCase()} at home.`,
    ingredients: "Whole spices roasted and ground in small batches (exact blend: owner to confirm)",
    howToUse: ["Sauté onions (and tomatoes if using) until soft.", "Add 1 tbsp ginger garlic paste, cook 1 minute.", `Add ${full} with a splash of water; cook 2–3 minutes.`, `Add ${meat} and cook covered until done.`],
    shelfLife: "9 months", storage: "Store in a cool, dry place. Close tightly after use.", serves: "Makes 4–5 servings",
    nutrition: "Per 100g (approx.): Energy 320 kcal · Carbs 45g · Protein 12g · Fat 10g",
    variants: [v(`FF-NM-${code}-150`, "150g", 120, 135)], // PLACEHOLDER price
    badges: [], rating: 0, reviewCount: 0,
    pairsWith: ["ginger-garlic-paste", "golden-birista", "pure-desi-cow-ghee"], popularity: pop,
  };
};
nonVegMasalas.forEach(([n, t, p, m]) => products.push(masala(n, t, p, m)));

// Veg ready-to-cook masalas — SAMPLE names kept until the owner shares the real 8–10 (same 150g pack and price as non-veg).
const vegMasalas = [
  ["Paneer Butter Masala", "Silky, buttery, restaurant-red", 82],
  ["Kadai Paneer", "Smoky kadai heat, capsicum-ready", 70],
  ["Chole", "Dark, tangy Punjabi chole", 80],
  ["Rajma", "Sunday rajma-chawal, sorted", 72],
  ["Pav Bhaji", "Mumbai street-cart swaad", 85],
  ["Veg Biryani", "Fragrant dum for veg biryani", 74],
  ["Dal Tadka", "Dhaba-style tadka in a spoon", 68],
  ["Sambhar", "Tangy, roasted South Indian blend", 60],
];
vegMasalas.forEach(([name, tagline, pop]) => {
  const full = /masala$/i.test(name) ? name : `${name} Masala`;
  const id = slugify(full);
  const code = name.replace(/[^A-Za-z]/g, "").slice(0, 5).toUpperCase();
  products.push({
    id, name: full, category: "veg-masalas", isVeg: true, tagline,
    description: `A ready-to-cook ${name.toLowerCase()} masala, roasted and ground in small batches from whole spices. Measured so you don't have to — one pack, one pan, restaurant-style ${name.toLowerCase()} at home.`,
    ingredients: "Whole spices roasted and ground in small batches (exact blend: owner to confirm)",
    howToUse: ["Sauté onions (and tomatoes if using) until soft.", "Add 1 tbsp ginger garlic paste, cook 1 minute.", `Add ${full} with a splash of water; cook 2–3 minutes.`, "Add vegetables, paneer or pulses and simmer until done."],
    shelfLife: "9 months", storage: "Store in a cool, dry place. Close tightly after use.", serves: "Makes 4–5 servings",
    nutrition: "Per 100g (approx.): Energy 320 kcal · Carbs 45g · Protein 12g · Fat 10g",
    variants: [v(`FF-VM-${code}-150`, "150g", 120, 135)], // PLACEHOLDER price
    badges: [], rating: 0, reviewCount: 0, pairsWith: ["ginger-garlic-paste", "pure-desi-cow-ghee"], popularity: pop,
  });
});

products.push({
  id: "pure-desi-cow-ghee", name: "Pure Desi Cow Ghee", category: "ghee", isVeg: true,
  tagline: "Danedar, golden, slow-cooked",
  description: "Slow-cooked desi cow ghee with the grainy (danedar) texture and nutty aroma you remember from your nani's kitchen.",
  ingredients: "Milk fat from cow's milk",
  howToUse: ["Finish dal, khichdi and rotis with a spoonful.", "Use for tadka — it has a high smoke point.", "Brush over biryani before dum for aroma."],
  shelfLife: "9 months", storage: "Store in a cool, dry place. No refrigeration needed.", serves: "500g ≈ 50 tadkas",
  nutrition: "Per 100g (approx.): Energy 897 kcal · Fat 99.7g",
  variants: [v("FF-GHE-500", "500g", 745, 850), v("FF-GHE-1K", "1kg", 1450, 1650)],
  badges: [], rating: 0, reviewCount: 0, pairsWith: ["golden-birista", "mango-pickle"], popularity: 95,
});

products.push({
  id: "strong-ctc-chai-patti", name: "Chai Patti", category: "chai-patti", isVeg: true,
  tagline: "Kadak colour, kadak taste",
  description: "CTC tea granules chosen for a deep colour and a strong, malty cup that stands up to milk and sugar. The tea our wholesale customers serve in hotels, now in your kitchen.",
  ingredients: "CTC black tea",
  howToUse: ["Boil 1 cup water with 1 tsp chai patti for 2 minutes.", "Add ½ cup milk and sugar to taste; bring to a boil twice.", "Strain and serve hot."],
  shelfLife: "18 months", storage: "Airtight container, away from moisture and strong smells.", serves: "250g ≈ 125 cups",
  nutrition: "Negligible calories when brewed without milk and sugar",
  variants: [v("FF-CHA-250", "250g", 140, 160), v("FF-CHA-500", "500g", 270, 300), v("FF-CHA-1K", "1kg", 520, 580)],
  badges: [], rating: 0, reviewCount: 0, pairsWith: ["mango-pickle", "pure-desi-cow-ghee"], popularity: 80,
});

const pickles = [
  ["Mango Pickle", "Ripe aam, mustard oil, ghar ka achaar", 88],
  ["Raw Mango Pickle", "Kacchi kairi, sharp and tangy", 84],
  ["Vegetable Pickle", "Mixed vegetables in one jar", 70],
  ["Fresh Lemon Pickle", "Sun-cured, tangy, slightly sweet", 74],
  ["Chilli Pickle", "For people who like it hot", 72],
];
pickles.forEach(([n, t, p]) => {
  const id = slugify(n);
  const code = id.replace(/-/g, "").slice(0, 5).toUpperCase();
  products.push({
    id, name: n, category: "pickles", isVeg: true, tagline: t,
    description: `${n} made the way our family has always made it — hand-cut, sun-cured and matured in oil with freshly pounded spices. A spoonful turns plain dal-chawal into a meal.`,
    ingredients: "Main ingredient, mustard oil, salt, red chilli, fenugreek, fennel, mustard seeds, turmeric, asafoetida (owner to confirm)",
    howToUse: ["Serve a spoonful with dal-chawal, parathas or khichdi.", "Always use a dry spoon; keep the pickle under a layer of oil."],
    shelfLife: "12 months", storage: "Store away from sunlight. Use a dry spoon.", serves: "250g ≈ 40 servings",
    nutrition: "Per 100g (approx.): Energy 250 kcal · Carbs 10g · Protein 2g · Fat 22g",
    variants: [v(`FF-PKL-${code}-250`, "250g", 150, 170), v(`FF-PKL-${code}-500`, "500g", 280, 320), v(`FF-PKL-${code}-1K`, "1kg", 520, 600)], // 1kg PLACEHOLDER price
    badges: [], rating: 0, reviewCount: 0, pairsWith: ["strong-ctc-chai-patti", "pure-desi-cow-ghee"], popularity: p,
  });
});


// Combos & hampers — priced on the server from their contents (see lib/pricing.ts)
const MASALAS = ["veg-masalas", "non-veg-masalas"];
const combo = (o) => ({ ingredients: "See individual products", shelfLife: "See individual products", storage: "See individual products", nutrition: "See individual products", rating: 0, reviewCount: 0, ...o });
products.push(combo({
  id: "the-biryani-kit", name: "The Biryani Kit", category: "combos", isVeg: false,
  tagline: "Everything for a perfect dum biryani",
  description: "Everything for a perfect dum biryani in one box: Mutton / Chicken Biryani Masala + Fried Onion (Birista) 500g + Ginger Garlic Paste 500g + Desi Cow Ghee 500g. Save 15% versus buying separately.",
  howToUse: ["Follow our Hyderabadi Chicken Dum Biryani recipe on the Recipes page."], serves: "Biryani for 5–6 people, with spare paste, birista and ghee",
  combo: { discount: 0.15, fixed: [{ id: "mutton-chicken-biryani-masala", size: "150g" }, { id: "golden-birista", size: "500g" }, { id: "ginger-garlic-paste", size: "500g" }, { id: "pure-desi-cow-ghee", size: "500g" }] },
  variants: [{ size: "1 kit", price: 0, mrp: 0, sku: "FF-KIT-BIR", inStock: true }],
  badges: ["Save 15%"], pairsWith: ["mango-pickle"], popularity: 99,
}));
products.push(combo({
  id: "curry-night-box", name: "Curry Night Box", category: "combos", isVeg: true,
  tagline: "Any 4 masalas + Ginger Garlic Paste",
  description: "Pick any 4 ready-to-cook masalas and we add a 500g Ginger Garlic Paste. Four dinners, zero guesswork. 10% off the box.",
  howToUse: ["Pick your 4 masalas below and add the box to cart."], serves: "4 meals for 4–5 people",
  combo: { discount: 0.1, fixed: [{ id: "ginger-garlic-paste", size: "500g" }], pick: { count: 4, categories: MASALAS, size: "150g" } },
  variants: [{ size: "1 box", price: 0, mrp: 0, sku: "FF-BOX-CUR", inStock: true }],
  badges: ["Save 10%"], pairsWith: ["golden-birista"], popularity: 85,
}));
products.push(combo({
  id: "build-your-own-masala-box", name: "Build Your Own Masala Box", category: "combos", isVeg: true,
  tagline: "Pick any 5 masalas, get 15% off",
  description: "Your kitchen, your rules. Choose any 5 ready-to-cook masalas — veg, non-veg or both — and 15% comes off automatically.",
  howToUse: ["Pick 5 masalas below — the discount applies automatically."], serves: "5 meals for 4–5 people",
  combo: { discount: 0.15, fixed: [], pick: { count: 5, categories: MASALAS, size: "150g" } },
  variants: [{ size: "5 × 150g", price: 0, mrp: 0, sku: "FF-BOX-BYO", inStock: true }],
  badges: ["Save 15%"], pairsWith: ["ginger-garlic-paste"], popularity: 90,
}));
products.push(combo({
  id: "chai-and-achaar-gift-hamper", name: "Chai & Achaar Gift Hamper", category: "combos", isVeg: true,
  tagline: "A premium box for people you love",
  description: "Chai Patti 250g, Mango Pickle 250g, Fresh Lemon Pickle 250g and Desi Cow Ghee 500g in a gift box. Add a gift message at checkout.",
  howToUse: ["Gift it. Watch them smile."], serves: "1 hamper", gift: true,
  combo: { discount: 0.1, fixed: [{ id: "strong-ctc-chai-patti", size: "250g" }, { id: "mango-pickle", size: "250g" }, { id: "fresh-lemon-pickle", size: "250g" }, { id: "pure-desi-cow-ghee", size: "500g" }] },
  variants: [{ size: "1 hamper", price: 0, mrp: 0, sku: "FF-HMP-CHA", inStock: true }],
  badges: ["Gift"], pairsWith: [], popularity: 82,
}));
products.push(combo({
  id: "festive-hamper", name: "Festive Hamper", category: "combos", isVeg: true, festiveOnly: true,
  tagline: "Seasonal box for Diwali, Eid & Rakhi",
  description: "Our seasonal hamper: Desi Cow Ghee 500g, Chai Patti 250g, Raw Mango Pickle 250g and Paneer Butter Masala, in a festive box. Shown only when festive mode is on.",
  howToUse: ["Gift it, share it, celebrate."], serves: "1 hamper", gift: true,
  combo: { discount: 0.12, fixed: [{ id: "pure-desi-cow-ghee", size: "500g" }, { id: "strong-ctc-chai-patti", size: "250g" }, { id: "raw-mango-pickle", size: "250g" }, { id: "paneer-butter-masala", size: "150g" }] },
  variants: [{ size: "1 hamper", price: 0, mrp: 0, sku: "FF-HMP-FES", inStock: true }],
  badges: ["Festive"], pairsWith: [], popularity: 70,
}));

const out = products.map((p) => ({ slug: p.id, images: img(p.id), ...p, slug: p.id, images: img(p.id) }));
// fix ordering: id, slug first
const ordered = out.map(({ id, slug, name, ...rest }) => ({ id, slug, name, ...rest, addedAt: ADDED[id] || "2026-01-15" }));
writeFileSync(new URL("../data/products.json", import.meta.url), JSON.stringify(ordered, null, 2));
console.log(ordered.length, "products");
