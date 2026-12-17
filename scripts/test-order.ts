// Sanity test: npx tsx scripts/test-order.ts
import { computeTotals } from "../lib/pricing";
import { buildNotes, ownerMessage, priceOrder, sanitizeCustomer, summaryFromNotes } from "../lib/server/order";
const items = [{ id: "mutton-chicken-biryani-masala", size: "150g", qty: 2 }, { id: "golden-birista", size: "500g", qty: 1 }, { id: "pure-desi-cow-ghee", size: "500g", qty: 1 }, { id: "ginger-garlic-paste", size: "5kg", qty: 1 }, { id: "build-your-own-masala-box", size: "5 × 150g", qty: 1, picks: ["chole-masala", "rajma-masala", "butter-chicken-masala", "fish-prawn-curry-masala", "kabab-masala"] }];
const c = sanitizeCustomer({ name: "Ayesha Khan", phone: "9812345678", pincode: "500034", city: "Hyderabad", state: "Telangana", house: "Flat 302, Green Residency", street: "Banjara Hills", note: "Please deliver after 6 pm" });
const t = priceOrder(items, "WELCOME10", c);
const notes = buildNotes("FF-20261130-0042", items, c, "WELCOME10", t);
for (const [k, v] of Object.entries(notes)) if (v.length > 256) throw new Error(`note ${k} too long`);
console.log("notes keys:", Object.keys(notes).length, "(max 15)");
const s = summaryFromNotes(notes, "razorpay", t.total, "pay_TEST123");
console.log(ownerMessage(s));
console.log("\nremoved product rejected:", computeTotals([{ id: "garlic-pickle", size: "250g", qty: 1 }]).invalid.length === 1);
console.log("bad picks rejected:", computeTotals([{ id: "build-your-own-masala-box", size: "5 × 150g", qty: 1, picks: ["chole-masala"] }]).invalid.length === 1);
console.log("bad qty rejected:", computeTotals([{ id: "golden-birista", size: "500g", qty: -3 }]).invalid.length === 1);
