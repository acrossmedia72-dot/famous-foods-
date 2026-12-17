#!/usr/bin/env node
/**
 * Fills the LOCAL PGlite database (./.data/pglite) with ~90 days of realistic demo traffic,
 * orders and leads so the /admin dashboard can be explored.
 *
 *   npm run db:seed          (stop `next dev` first — PGlite allows one process at a time)
 *
 * SAFETY: refuses to run when DATABASE_URL is set or NODE_ENV=production.
 * It never touches Neon / production. Demo rows are marked: order ids start with "SEED-",
 * visitor ids with "seed_". Run with --reset to wipe the local tables first.
 */
import { mkdirSync, readFileSync } from "node:fs";
import { SCHEMA } from "../db/schema.mjs";

if (process.env.DATABASE_URL || process.env.NODE_ENV === "production" || process.env.VERCEL) {
  console.error("✗ Refusing to seed: DATABASE_URL / production environment detected. This script only fills the LOCAL database.");
  process.exit(1);
}
const { PGlite } = await import("@electric-sql/pglite");
const dir = process.env.LOCAL_DB_DIR || ".data/pglite";
mkdirSync(dir, { recursive: true });
const db = new PGlite(dir);
await db.exec(SCHEMA);
if (process.argv.includes("--reset")) { await db.exec("TRUNCATE events, orders, leads RESTART IDENTITY"); console.log("· local tables cleared"); }
else { await db.exec("DELETE FROM events WHERE visitor_id LIKE 'seed_%'; DELETE FROM orders WHERE order_id LIKE 'SEED-%'; DELETE FROM leads WHERE (data->>'seed') = 'true';"); }

const products = JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url))).filter((p) => p.category !== "combos");
let seed = 42; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const wpick = (pairs) => { const t = pairs.reduce((s, [, w]) => s + w, 0); let x = rnd() * t; for (const [v, w] of pairs) if ((x -= w) <= 0) return v; return pairs[0][0]; };
const id = () => Math.floor(rnd() * 36 ** 8).toString(36).padStart(8, "0");

const SOURCES = [[{ ref: "" }, 30], [{ ref: "https://www.google.com/" }, 28], [{ ref: "https://l.instagram.com/" }, 14], [{ utm: ["instagram", "social", "diwali_reels"] }, 9], [{ utm: ["facebook", "cpc", "biryani_kit"] }, 6], [{ ref: "https://www.youtube.com/" }, 4], [{ utm: ["whatsapp", "broadcast", "weekly_offer"] }, 6], [{ ref: "https://www.bing.com/" }, 3]];
const DEVICES = [[["mobile", "Chrome", "Android"], 55], [["mobile", "Safari", "iOS"], 18], [["desktop", "Chrome", "Windows"], 14], [["desktop", "Safari", "macOS"], 5], [["mobile", "Samsung Internet", "Android"], 5], [["tablet", "Safari", "iOS"], 3]];
const CITIES = [[["Mumbai", "MH", "400"], 34], [["Thane", "MH", "401"], 10], [["Pune", "MH", "411"], 9], [["Bengaluru", "KA", "560"], 9], [["New Delhi", "DL", "110"], 8], [["Hyderabad", "TG", "500"], 7], [["Ahmedabad", "GJ", "380"], 5], [["Chennai", "TN", "600"], 4], [["Kolkata", "WB", "700"], 4], [["Lucknow", "UP", "226"], 3]];
const STATE = { MH: "Maharashtra", KA: "Karnataka", DL: "Delhi", TG: "Telangana", GJ: "Gujarat", TN: "Tamil Nadu", WB: "West Bengal", UP: "Uttar Pradesh" };
const NAMES = ["Aarav Shah", "Ananya Iyer", "Rohan Mehta", "Fatima Shaikh", "Priya Nair", "Imran Qureshi", "Sneha Patil", "Vikram Rao", "Zoya Khan", "Kabir Malhotra", "Neha Joshi", "Arjun Reddy", "Sana Ansari", "Meera Pillai", "Farhan Siddiqui", "Pooja Desai"];
const SEARCHES = [["biryani masala", 8], ["ghee", 7], ["birista", 6], ["ginger garlic paste", 5], ["chai", 4], ["pickle", 4], ["paneer", 3], ["garam masala", 3], ["hing", 2], ["sambar", 2], ["kasuri methi", 1], ["mutton", 2]];
const pop = products.map((p) => [p, p.popularity || 50]);

const DAY = 86400000, now = Date.now(), start = now - 90 * DAY;
const events = [], orders = [], phones = [];
let nOrd = 0;
const ev = (o) => events.push(o);

for (let d = 0; d < 90; d++) {
  const dayStart = start + d * DAY;
  const growth = 0.6 + (d / 90) * 0.8;
  const weekend = [0, 6].includes(new Date(dayStart).getDay()) ? 1.25 : 1;
  const sessionsToday = Math.round((22 + rnd() * 14) * growth * weekend);
  for (let s = 0; s < sessionsToday; s++) {
    const returning = rnd() < 0.22 && phones.length > 0;
    const vid = "seed_" + (returning ? pick(phones).vid : id());
    const sid = "seed_" + id();
    const src = wpick(SOURCES), [device, browser, os] = wpick(DEVICES), [city, reg, pin3] = wpick(CITIES);
    let t = dayStart + (8 + rnd() * 15) * 3600000;
    if (t > now) continue;
    const base = { visitor_id: vid, session_id: sid, referrer: src.ref || null, utm_source: src.utm?.[0] || null, utm_medium: src.utm?.[1] || null, utm_campaign: src.utm?.[2] || null, device, browser, os, country: "IN", region: reg, city };
    const step = (name, path, extra = {}) => { t += (5 + rnd() * 60) * 1000; ev({ ...base, ts: new Date(t), name, path, product_id: extra.product_id || null, value: extra.value ?? null, props: extra.props || {} }); };
    const view = (path) => { step("page_view", path); step("page_leave", path, { props: { time_on_page_ms: Math.round(8000 + rnd() * 90000), scroll_depth: Math.round(20 + rnd() * 80) } }); };
    const landing = wpick([["/", 45], ["/shop", 20], [`/product/${wpick(pop).slug}`, 25], ["/shop/non-veg-masalas", 5], ["/recipes", 5]]);
    view(landing);
    if (rnd() < 0.18) { const [term] = [wpick(SEARCHES)]; step("search", "/shop", { props: { search_term: term, result_count: term === "hing" || term === "kasuri methi" ? 0 : 1 + Math.floor(rnd() * 6), location: "shop" } }); }
    if (rnd() < 0.08) step("whatsapp_click", landing, { props: { location: wpick([["float", 6], ["card_notify", 1], ["checkout_error", 1], ["order_success_track", 2]]) } });
    if (d > 2 && rnd() < 0.12) { step("popup_view", landing, { props: { popup: "welcome" } }); if (rnd() < 0.2) step("popup_convert", landing, { props: { popup: "welcome", action: "apply", coupon: "WELCOME10" } }); }
    if (rnd() > 0.62) continue; // bounced
    const cart = [];
    const nViews = 1 + Math.floor(rnd() * 3);
    for (let v = 0; v < nViews; v++) {
      const p = wpick(pop), variant = p.variants.find((x) => x.inStock) || p.variants[0];
      view(`/product/${p.slug}`);
      step("view_item", `/product/${p.slug}`, { product_id: p.id, value: variant.price, props: { items: [{ item_id: p.id }] } });
      const lowCart = p.id === products[products.length - 1].id; // one product with many views but few carts
      if (rnd() < (lowCart ? 0.02 : 0.24)) { const q = rnd() < 0.2 ? 2 : 1; cart.push({ p, variant, q }); step("add_to_cart", `/product/${p.slug}`, { product_id: p.id, value: variant.price * q, props: { items: [{ item_id: p.id, item_variant: variant.size, quantity: q }] } }); }
      else if (rnd() < 0.05) step("add_to_wishlist", `/product/${p.slug}`, { product_id: p.id, props: { items: [{ item_id: p.id }] } });
    }
    if (!cart.length) continue;
    step("view_cart", landing);
    if (rnd() < 0.35) continue;
    const subtotal = cart.reduce((s, c) => s + c.variant.price * c.q, 0);
    const coupon = rnd() < 0.3 ? wpick([["WELCOME10", 6], ["FLAT50", 2], ["NEXT10", 1]]) : null;
    if (coupon) step("apply_coupon", "/checkout", { props: { coupon, success: !(coupon === "FLAT50" && subtotal < 499) } });
    const discount = coupon === "WELCOME10" || coupon === "NEXT10" ? Math.min(300, Math.round(subtotal * 0.1)) : coupon === "FLAT50" && subtotal >= 499 ? 50 : 0;
    const delivery = subtotal - discount >= 499 ? 0 : 49;
    const cod = rnd() < 0.18;
    const total = subtotal - discount + delivery + (cod ? 30 : 0);
    step("begin_checkout", "/checkout", { value: total });
    if (rnd() < 0.3) continue; // left at checkout without submitting
    step("add_shipping_info", "/checkout", { value: total });
    step("add_payment_info", "/checkout", { value: total, props: { payment_type: cod ? "cod" : "online" } });
    const fate = cod ? "cod" : wpick([["paid", 78], ["pending", 10], ["failed", 7], ["cancelled", 5]]);
    const known = returning ? phones.find((x) => "seed_" + x.vid === vid) : null;
    const name = known?.name || pick(NAMES), phone = known?.phone || "9" + String(Math.floor(100000000 + rnd() * 899999999));
    if (!known) phones.push({ vid: vid.slice(5), name, phone });
    const orderId = `SEED-${String(++nOrd).padStart(5, "0")}`;
    if (fate === "paid" || fate === "cod") step("purchase", "/order-success", { value: total, props: { transaction_id: orderId, payment_type: fate === "cod" ? "cod" : "razorpay" } });
    if (fate === "failed" || fate === "cancelled") step("payment_failed", "/checkout", { value: total, props: { reason: fate } });
    const age = now - t;
    const status = fate === "paid" && age > 6 * DAY ? wpick([["delivered", 8], ["shipped", 1], ["paid", 1]]) : fate === "paid" && age > 2 * DAY ? wpick([["shipped", 3], ["paid", 1]]) : fate;
    orders.push({ order_id: orderId, created_at: new Date(t), status, payment: cod ? "cod" : "razorpay", total, subtotal, discount, delivery, cod_fee: cod ? 30 : 0, coupon: discount ? coupon : null, customer_name: name, phone, city, state: STATE[reg], pincode: pin3 + String(Math.floor(rnd() * 900) + 100).slice(0, 3),
      items: cart.map((c) => ({ id: c.p.id, name: c.p.name, size: c.variant.size, qty: c.q, unit: c.variant.price, total: c.variant.price * c.q })), visitor_id: vid, session_id: sid, utm_source: src.utm?.[0] || (src.ref ? new URL(src.ref).hostname.replace(/^www\.|^l\./, "") : null) });
  }
}

const insert = async (table, cols, rows) => {
  for (let i = 0; i < rows.length; i += 400) {
    const chunk = rows.slice(i, i + 400), params = [];
    const values = chunk.map((r) => `(${cols.map((c) => { const v = r[c]; params.push(v && typeof v === "object" && !(v instanceof Date) ? JSON.stringify(v) : v ?? null); return `$${params.length}`; }).join(",")})`).join(",");
    await db.query(`INSERT INTO ${table} (${cols.join(",")}) VALUES ${values}`, params);
  }
};
await insert("events", ["ts", "name", "visitor_id", "session_id", "path", "referrer", "utm_source", "utm_medium", "utm_campaign", "device", "browser", "os", "country", "region", "city", "product_id", "value", "props"], events);
await insert("orders", ["order_id", "created_at", "status", "payment", "total", "subtotal", "discount", "delivery", "cod_fee", "coupon", "customer_name", "phone", "city", "state", "pincode", "items", "visitor_id", "session_id", "utm_source"], orders);

const leads = [];
for (let i = 0; i < 46; i++) {
  const type = wpick([["newsletter", 20], ["wholesale", 10], ["contact", 9], ["back_in_stock", 7]]);
  const [city] = wpick(CITIES), name = pick(NAMES);
  leads.push({ ts: new Date(now - rnd() * 90 * DAY), type, status: wpick([["new", 5], ["contacted", 3], ["won", 1], ["lost", 1]]), name: type === "newsletter" || type === "back_in_stock" ? null : name,
    phone: type === "back_in_stock" ? null : "9" + String(Math.floor(100000000 + rnd() * 899999999)), email: type === "newsletter" ? `reader${i}@example.com` : null,
    business: type === "wholesale" ? pick(["Spice Route Restaurant", "Hotel Sagar", "Biryani House", "Green Grocers", "Annapurna Caterers"]) : null, city: type === "wholesale" ? city : null,
    data: type === "wholesale" ? { seed: true, business_type: pick(["Restaurant", "Caterer", "Retailer"]), products: ["Birista", "Ginger Garlic Paste"], quantity: pick(["25kg", "50kg", "100kg"]) } : type === "back_in_stock" ? { seed: true, product: pick(products).name, size: "250g" } : type === "contact" ? { seed: true, subject: "Order question", message: "Do you deliver to my area?" } : { seed: true, source: "footer" } });
}
await insert("leads", ["ts", "type", "status", "name", "phone", "email", "business", "city", "data"], leads);
await db.close();
console.log(`✓ Seeded LOCAL database: ${events.length} events, ${orders.length} orders, ${leads.length} leads (90 days).`);
