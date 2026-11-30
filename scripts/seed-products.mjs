// One-time seed that wrote data/products.json. Edit data/products.json directly from now on.
import { writeFileSync } from "node:fs";

const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const v = (sku, size, price, mrp, extra = {}) => ({ size, price, mrp, sku, inStock: true, ...extra });
const img = (id) => [`/images/products/${id}.svg`, `/images/products/${id}-use.svg`];

const products = [];

products.push({
  id: "ginger-garlic-paste", name: "Classic Ginger Garlic Paste", category: "ginger-garlic-paste", isVeg: true,
  tagline: "Ground fresh, the base of every tadka",
  description: "Fresh ginger and garlic, cleaned and ground in small batches the same morning they are packed. The exact paste our restaurant partners buy by the bucket — smooth, pungent and ready to hit hot oil.",
  ingredients: "Fresh ginger, fresh garlic, salt, edible vegetable oil, acidity regulator (owner to confirm)",
  howToUse: ["Heat oil or ghee in a pan.", "Add 1 tbsp paste per 500g of meat or vegetables after the onions turn golden.", "Sauté for 1–2 minutes until the raw smell goes.", "Continue with masala and your main ingredient."],
  shelfLife: "3 months unopened", storage: "Refrigerate after opening. Always use a dry spoon.", serves: "≈ 60 tadkas per kg",
  nutrition: "Per 100g (approx.): Energy 110 kcal · Carbs 18g · Protein 4g · Fat 2g",
  variants: [v("FF-GGP-500", "500g", 120, 140), v("FF-GGP-1K", "1kg", 220, 260, { lowStock: true })],
  badges: ["Bestseller"], rating: 4.8, reviewCount: 214, pairsWith: ["golden-birista", "chicken-dum-biryani-masala"], popularity: 98,
});

products.push({
  id: "golden-birista", name: "Golden Birista (Fresh Fried Onions)", category: "birista", isVeg: true,
  tagline: "Golden, crispy, ready to layer",
  description: "Thin-sliced onions fried slowly until deep gold and crisp — the birista that makes a dum biryani smell like a wedding kitchen. Saves you 45 minutes and a smoky kitchen.",
  ingredients: "Onion, edible vegetable oil",
  howToUse: ["Layer generously between rice and gravy in biryani.", "Crush into korma, nihari or haleem for body and sweetness.", "Sprinkle on dal, raita or pulao to finish."],
  shelfLife: "4 months unopened", storage: "Keep airtight in a cool, dry place. Refrigerate in humid weather.", serves: "200g ≈ 3 biryanis",
  nutrition: "Per 100g (approx.): Energy 590 kcal · Carbs 45g · Protein 6g · Fat 42g",
  variants: [v("FF-BIR-200", "200g", 140, 160), v("FF-BIR-500", "500g", 260, 300), v("FF-BIR-1K", "1kg", 480, 560, { lowStock: true })],
  badges: ["Bestseller"], rating: 4.9, reviewCount: 326, pairsWith: ["chicken-dum-biryani-masala", "pure-desi-cow-ghee"], popularity: 100,
});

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
const nonVegMasalas = [
  ["Chicken Dum Biryani", "Hyderabadi dum, layered perfectly", 99],
  ["Mutton Biryani", "Slow-dum spice for tender mutton", 84],
  ["Butter Chicken", "Creamy makhani, the real way", 90],
  ["Chicken Curry", "Ghar ka chicken curry, every time", 86],
  ["Mutton Korma", "Rich, royal, birista-friendly", 76],
  ["Chicken 65", "Fiery, crisp, starter-ready", 78],
  ["Fish Curry", "Coastal tang, Konkan warmth", 64],
  ["Tikka / Kebab", "Tandoor char without a tandoor", 81],
];
const masala = (name, tagline, pop, isVeg) => {
  const full = /masala$/i.test(name) ? name : `${name} Masala`;
  const id = slugify(full);
  const code = name.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase();
  return {
    id, name: full, category: isVeg ? "veg-masalas" : "non-veg-masalas", isVeg,
    tagline,
    description: `A ready-to-cook ${name.toLowerCase()} masala, roasted and ground in small batches from whole spices. Measured so you don't have to — one pack, one pan, restaurant-style ${name.toLowerCase()} at home. Makes 4–5 servings.`,
    ingredients: "Coriander, red chilli, cumin, turmeric, black pepper, cardamom, clove, cinnamon, bay leaf, dry ginger, salt (exact blend: owner to confirm)",
    howToUse: ["Sauté onions (and tomatoes if using) until soft.", "Add 1 tbsp ginger garlic paste, cook 1 minute.", `Add the full pack of ${full} with a splash of water; cook 2–3 minutes.`, isVeg ? "Add vegetables/paneer/pulses and simmer until done." : "Add 500g meat/fish and cook covered until tender."],
    shelfLife: "9 months", storage: "Store in a cool, dry place. Close tightly after use.", serves: "Makes 4–5 servings",
    nutrition: "Per 100g (approx.): Energy 320 kcal · Carbs 45g · Protein 12g · Fat 10g",
    variants: [v(`FF-${isVeg ? "V" : "N"}M-${code}-100`, "100g", 90, 100)],
    badges: pop > 95 ? ["Bestseller"] : pop < 66 ? ["New"] : [], rating: +(4.5 + (pop % 5) / 10).toFixed(1), reviewCount: 40 + pop,
    pairsWith: isVeg ? ["ginger-garlic-paste", "pure-desi-cow-ghee"] : ["golden-birista", "ginger-garlic-paste"], popularity: pop,
  };
};
vegMasalas.forEach(([n, t, p]) => products.push(masala(n, t, p, true)));
nonVegMasalas.forEach(([n, t, p]) => products.push(masala(n, t, p, false)));

const pickles = [
  ["Mango Pickle", "Raw aam, mustard oil, ghar ka achaar", 88],
  ["Lemon Pickle", "Sun-cured, tangy, slightly sweet", 72],
  ["Mixed Veg Pickle", "Carrot, gobhi, mirchi in one jar", 66],
  ["Green Chilli Pickle", "For people who like it hot", 69],
  ["Garlic Pickle", "Whole cloves, bold and punchy", 75],
];
pickles.forEach(([n, t, p]) => {
  const id = slugify(n);
  products.push({
    id, name: n, category: "pickles", isVeg: true, tagline: t,
    description: `${n} made the way our family has always made it — hand-cut, sun-cured and matured in mustard oil with freshly pounded spices. A spoonful turns plain dal-chawal into a meal.`,
    ingredients: "Main ingredient, mustard oil, salt, red chilli, fenugreek, fennel, mustard seeds, turmeric, asafoetida (owner to confirm)",
    howToUse: ["Serve a spoonful with dal-chawal, parathas or khichdi.", "Always use a dry spoon; keep the pickle under a layer of oil."],
    shelfLife: "12 months", storage: "Store away from sunlight. Use a dry spoon.", serves: "250g ≈ 40 servings",
    nutrition: "Per 100g (approx.): Energy 250 kcal · Carbs 10g · Protein 2g · Fat 22g",
    variants: [v(`FF-PKL-${id.slice(0, 4).toUpperCase()}-250`, "250g", 150, 170), v(`FF-PKL-${id.slice(0, 4).toUpperCase()}-500`, "500g", 280, 320)],
    badges: p > 85 ? ["Bestseller"] : [], rating: +(4.5 + (p % 4) / 10).toFixed(1), reviewCount: 20 + p, pairsWith: ["strong-ctc-chai-patti", "pure-desi-cow-ghee"], popularity: p,
  });
});

products.push({
  id: "pure-desi-cow-ghee", name: "Pure Desi Cow Ghee", category: "ghee", isVeg: true,
  tagline: "Danedar, golden, slow-cooked",
  description: "Slow-cooked desi cow ghee with the grainy (danedar) texture and nutty aroma you remember from your nani's kitchen. Packed in glass, never plastic.",
  ingredients: "Milk fat from cow's milk",
  howToUse: ["Finish dal, khichdi and rotis with a spoonful.", "Use for tadka — it has a high smoke point.", "Brush over biryani before dum for aroma."],
  shelfLife: "9 months", storage: "Store in a cool, dry place. No refrigeration needed.", serves: "500ml ≈ 50 tadkas",
  nutrition: "Per 100g (approx.): Energy 897 kcal · Fat 99.7g",
  variants: [v("FF-GHE-250", "250ml", 395, 450), v("FF-GHE-500", "500ml", 745, 850), v("FF-GHE-1L", "1L", 1450, 1650)],
  badges: ["Bestseller"], rating: 4.9, reviewCount: 188, pairsWith: ["golden-birista", "mango-pickle"], popularity: 95,
});

products.push({
  id: "strong-ctc-chai-patti", name: "Strong CTC Chai Patti", category: "chai-patti", isVeg: true,
  tagline: "Kadak colour, kadak taste",
  description: "Assam CTC granules chosen for a deep colour and a strong, malty cup that stands up to milk and sugar. The tea our wholesale customers serve in hotels, now in your kitchen.",
  ingredients: "CTC black tea",
  howToUse: ["Boil 1 cup water with 1 tsp chai patti for 2 minutes.", "Add ½ cup milk and sugar to taste; bring to a boil twice.", "Strain and serve hot."],
  shelfLife: "18 months", storage: "Airtight container, away from moisture and strong smells.", serves: "250g ≈ 125 cups",
  nutrition: "Negligible calories when brewed without milk and sugar",
  variants: [v("FF-CHA-250", "250g", 140, 160), v("FF-CHA-500", "500g", 270, 300), v("FF-CHA-1K", "1kg", 520, 580)],
  badges: [], rating: 4.7, reviewCount: 142, pairsWith: ["masala-chai-blend", "lemon-pickle"], popularity: 80,
});
products.push({
  id: "masala-chai-blend", name: "Masala Chai Blend", category: "chai-patti", isVeg: true,
  tagline: "Elaichi, adrak, saunth — already in",
  description: "Our strong CTC chai patti blended with cardamom, dry ginger, cinnamon and black pepper. Monsoon-evening chai in one spoon. (Owner to confirm availability.)",
  ingredients: "CTC black tea, cardamom, dry ginger, cinnamon, black pepper, clove",
  howToUse: ["Boil 1 cup water with 1 heaped tsp blend for 2–3 minutes.", "Add milk and sugar; boil twice and strain."],
  shelfLife: "12 months", storage: "Airtight container, away from moisture.", serves: "250g ≈ 110 cups",
  nutrition: "Negligible calories when brewed without milk and sugar",
  variants: [v("FF-MCH-250", "250g", 180, 200), v("FF-MCH-500", "500g", 340, 380, { inStock: false })],
  badges: ["New"], rating: 4.8, reviewCount: 64, pairsWith: ["strong-ctc-chai-patti", "pure-desi-cow-ghee"], popularity: 77,
});

// Combos & hampers — priced on the server from their contents (see lib/pricing.ts)
products.push({
  id: "the-biryani-kit", name: "The Biryani Kit", category: "combos", isVeg: false,
  tagline: "Everything for a perfect dum biryani",
  description: "Everything for a perfect dum biryani in one box: Chicken Dum Biryani Masala + Golden Birista 200g + Ginger Garlic Paste 500g + Desi Cow Ghee 250ml. Save 15% versus buying separately.",
  ingredients: "See individual products", howToUse: ["Follow our Hyderabadi Chicken Dum Biryani recipe on the Recipes page."],
  shelfLife: "See individual products", storage: "See individual products", serves: "1 biryani for 5–6 people (with spare paste, birista and ghee)",
  nutrition: "See individual products",
  combo: { discount: 0.15, fixed: [{ id: "chicken-dum-biryani-masala", size: "100g" }, { id: "golden-birista", size: "200g" }, { id: "ginger-garlic-paste", size: "500g" }, { id: "pure-desi-cow-ghee", size: "250ml" }] },
  variants: [{ size: "1 kit", price: 0, mrp: 0, sku: "FF-KIT-BIR", inStock: true }],
  badges: ["Save 15%", "Bestseller"], rating: 4.9, reviewCount: 97, pairsWith: ["mango-pickle"], popularity: 99,
});
products.push({
  id: "curry-night-box", name: "Curry Night Box", category: "combos", isVeg: true,
  tagline: "Any 4 masalas + Ginger Garlic Paste",
  description: "Pick any 4 ready-to-cook masalas and we add a 500g Ginger Garlic Paste. Four dinners, zero guesswork. 10% off the box.",
  ingredients: "See individual products", howToUse: ["Pick your 4 masalas below and add the box to cart."],
  shelfLife: "See individual products", storage: "See individual products", serves: "4 meals for 4–5 people",
  nutrition: "See individual products",
  combo: { discount: 0.1, fixed: [{ id: "ginger-garlic-paste", size: "500g" }], pick: { count: 4, categories: ["veg-masalas", "non-veg-masalas"], size: "100g" } },
  variants: [{ size: "1 box", price: 0, mrp: 0, sku: "FF-BOX-CUR", inStock: true }],
  badges: ["Save 10%"], rating: 4.8, reviewCount: 41, pairsWith: ["golden-birista"], popularity: 85,
});
products.push({
  id: "build-your-own-masala-box", name: "Build Your Own Masala Box", category: "combos", isVeg: true,
  tagline: "Pick any 5 masalas, get 15% off",
  description: "Your kitchen, your rules. Choose any 5 ready-to-cook masalas — veg, non-veg or both — and 15% comes off automatically.",
  ingredients: "See individual products", howToUse: ["Pick 5 masalas below — the discount applies automatically."],
  shelfLife: "See individual products", storage: "See individual products", serves: "5 meals for 4–5 people",
  nutrition: "See individual products",
  combo: { discount: 0.15, fixed: [], pick: { count: 5, categories: ["veg-masalas", "non-veg-masalas"], size: "100g" } },
  variants: [{ size: "5 × 100g", price: 0, mrp: 0, sku: "FF-BOX-BYO", inStock: true }],
  badges: ["Save 15%"], rating: 4.9, reviewCount: 58, pairsWith: ["ginger-garlic-paste"], popularity: 90,
});
products.push({
  id: "chai-and-achaar-gift-hamper", name: "Chai & Achaar Gift Hamper", category: "combos", isVeg: true,
  tagline: "A premium box for people you love",
  description: "Strong CTC Chai Patti 250g, Mango Pickle 250g, Lemon Pickle 250g and Desi Cow Ghee 250ml, packed in our premium gift box. Add a gift message at checkout.",
  ingredients: "See individual products", howToUse: ["Gift it. Watch them smile."],
  shelfLife: "See individual products", storage: "See individual products", serves: "1 hamper",
  nutrition: "See individual products", gift: true,
  combo: { discount: 0.1, fixed: [{ id: "strong-ctc-chai-patti", size: "250g" }, { id: "mango-pickle", size: "250g" }, { id: "lemon-pickle", size: "250g" }, { id: "pure-desi-cow-ghee", size: "250ml" }] },
  variants: [{ size: "1 hamper", price: 0, mrp: 0, sku: "FF-HMP-CHA", inStock: true }],
  badges: ["Gift"], rating: 4.9, reviewCount: 33, pairsWith: [], popularity: 82,
});
products.push({
  id: "festive-hamper", name: "Festive Hamper", category: "combos", isVeg: true, festiveOnly: true,
  tagline: "Seasonal box for Diwali, Eid & Rakhi",
  description: "Our seasonal hamper: Desi Cow Ghee 500ml, Masala Chai Blend 250g, Garlic Pickle 250g and Paneer Butter Masala, in a festive box. Shown only when festive mode is on.",
  ingredients: "See individual products", howToUse: ["Gift it, share it, celebrate."],
  shelfLife: "See individual products", storage: "See individual products", serves: "1 hamper",
  nutrition: "See individual products", gift: true,
  combo: { discount: 0.12, fixed: [{ id: "pure-desi-cow-ghee", size: "500ml" }, { id: "masala-chai-blend", size: "250g" }, { id: "garlic-pickle", size: "250g" }, { id: "paneer-butter-masala", size: "100g" }] },
  variants: [{ size: "1 hamper", price: 0, mrp: 0, sku: "FF-HMP-FES", inStock: true }],
  badges: ["Festive"], rating: 5, reviewCount: 12, pairsWith: [], popularity: 70,
});

const out = products.map((p) => ({ slug: p.id, images: img(p.id), ...p, slug: p.id, images: img(p.id) }));
// fix ordering: id, slug first
const ordered = out.map(({ id, slug, name, ...rest }) => ({ id, slug, name, ...rest }));
writeFileSync(new URL("../data/products.json", import.meta.url), JSON.stringify(ordered, null, 2));
console.log(ordered.length, "products");
