// Sanity test: npx tsx scripts/test-order.ts
import { computeTotals } from "../lib/pricing";
import { buildNotes, ownerMessage, priceOrder, sanitizeCustomer, summaryFromNotes } from "../lib/server/order";
const items = [{ id: "chicken-dum-biryani-masala", size: "100g", qty: 2 }, { id: "golden-birista", size: "500g", qty: 1 }, { id: "pure-desi-cow-ghee", size: "500ml", qty: 1 }, { id: "build-your-own-masala-box", size: "5 × 100g", qty: 1, picks: ["chole-masala", "rajma-masala", "butter-chicken-masala", "fish-curry-masala", "sambhar-masala"] }];
const c = sanitizeCustomer({ name: "Ayesha Khan", phone: "9812345678", pincode: "500034", city: "Hyderabad", state: "Telangana", house: "Flat 302, Green Residency", street: "Banjara Hills", note: "Please deliver after 6 pm" });
const t = priceOrder(items, "WELCOME10", c);
const notes = buildNotes("FF-20261130-0042", items, c, "WELCOME10", t);
for (const [k, v] of Object.entries(notes)) if (v.length > 256) throw new Error(`note ${k} too long`);
console.log("notes keys:", Object.keys(notes).length, "(max 15)");
const s = summaryFromNotes(notes, "razorpay", t.total, "pay_TEST123");
console.log(ownerMessage(s));
console.log("\nbad picks rejected:", computeTotals([{ id: "build-your-own-masala-box", size: "5 × 100g", qty: 1, picks: ["chole-masala"] }]).invalid.length === 1);
console.log("bad qty rejected:", computeTotals([{ id: "golden-birista", size: "500g", qty: -3 }]).invalid.length === 1);
