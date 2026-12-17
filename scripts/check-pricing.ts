// Sanity check: npx tsx --conditions=react-server scripts/check-pricing.ts
import { products } from "../lib/catalog";
import { computeTotals, unitPrice } from "../lib/pricing";
for (const p of products.filter((x) => x.combo)) {
  const u = unitPrice(p, p.variants[0].size)!;
  console.log(p.name.padEnd(30), "price", u.price, "mrp", u.mrp, "separately", u.separately, "save vs separately", u.separately - u.price);
}
const t = computeTotals([{ id: "mutton-chicken-biryani-masala", size: "150g", qty: 2 }, { id: "golden-birista", size: "500g", qty: 1 }, { id: "pure-desi-cow-ghee", size: "500g", qty: 1 }], "WELCOME10");
console.log("cart subtotal", t.subtotal, "total", t.total);
