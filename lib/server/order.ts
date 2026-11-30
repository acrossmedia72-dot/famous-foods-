import "server-only";
import { computeTotals } from "@/lib/pricing";
import { getProduct } from "@/lib/catalog";
import { deliveryEstimate, genericEta } from "@/lib/delivery";
import { formatINR } from "@/lib/format";
import { isEmail, isIndianMobile } from "@/lib/validate";
import type { CartItem, Customer, OrderSummary } from "@/lib/types";

type Item = Pick<CartItem, "id" | "size" | "qty" | "picks">;
/** Errors safe to show the customer. */
export class UserError extends Error {}
const clip = (s: unknown, n: number) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

export function sanitizeItems(raw: unknown): Item[] {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 40) throw new UserError("Your cart is empty or too large.");
  return raw.map((r) => {
    const o = r as Record<string, unknown>;
    return { id: clip(o.id, 60), size: clip(o.size, 20), qty: Math.floor(Number(o.qty)), picks: Array.isArray(o.picks) ? o.picks.slice(0, 10).map((p) => clip(p, 60)) : undefined };
  });
}

export function sanitizeCustomer(raw: unknown): Customer {
  const o = (raw || {}) as Record<string, unknown>;
  const c: Customer = {
    name: clip(o.name, 80), phone: clip(o.phone, 16).replace(/[^\d+]/g, ""), email: clip(o.email, 120) || undefined,
    pincode: clip(o.pincode, 6), city: clip(o.city, 60), state: clip(o.state, 60), house: clip(o.house, 120), street: clip(o.street, 160), landmark: clip(o.landmark, 100) || undefined,
    note: clip(o.note, 200) || undefined, giftWrap: o.giftWrap === true, giftMessage: clip(o.giftMessage, 200) || undefined,
  };
  if (c.name.length < 2) throw new UserError("Please enter your name.");
  if (!isIndianMobile(c.phone)) throw new UserError("Please enter a valid 10-digit mobile number.");
  if (c.email && !isEmail(c.email)) throw new UserError("Please enter a valid email or leave it blank.");
  if (!/^[1-9]\d{5}$/.test(c.pincode)) throw new UserError("Please enter a valid pincode.");
  if (!c.house || !c.street || !c.city || !c.state) throw new UserError("Please complete your address.");
  return c;
}

/** Totals recomputed on the server from data/products.json — browser prices are never used. */
export function priceOrder(items: Item[], coupon: string | undefined, c: Customer, cod = false) {
  const t = computeTotals(items, coupon, { cod, giftWrap: c.giftWrap });
  if (t.invalid.length) throw new UserError("Some items in your cart are no longer available. Please review your cart.");
  if (!t.lines.length || t.total <= 0) throw new UserError("Your cart is empty.");
  return t;
}

// ---------- Razorpay notes (max 15 keys × 256 chars) — our "database" ----------
const encItems = (items: Item[]) => items.map((i) => [i.id, i.size, i.qty, (i.picks || []).join("+")].join("~")).join(",");
const decItems = (s: string): Item[] => s.split(",").filter(Boolean).map((x) => { const [id, size, qty, picks] = x.split("~"); return { id, size, qty: Number(qty), picks: picks ? picks.split("+") : undefined }; });

export function buildNotes(orderId: string, items: Item[], c: Customer, coupon: string | undefined, t: ReturnType<typeof priceOrder>) {
  const enc = encItems(items);
  if (enc.length > 750) throw new UserError("That's a big order! Please message us on WhatsApp to place it.");
  return {
    ff_id: orderId, i1: enc.slice(0, 250), i2: enc.slice(250, 500), i3: enc.slice(500, 750),
    name: c.name, phone: c.phone, email: c.email || "",
    addr: clip([c.house, c.street, c.landmark].filter(Boolean).join(", "), 250), loc: `${c.city}|${c.state}|${c.pincode}`,
    note: c.note || "", gift: c.giftWrap || c.giftMessage ? clip(`${c.giftWrap ? "1" : "0"}|${c.giftMessage || ""}`, 250) : "",
    coupon: t.coupon?.code || "", tot: [t.subtotal, t.discount, t.delivery, t.giftWrapFee, t.codFee].join("|"),
  } as Record<string, string>;
}

export function summaryFromNotes(notes: Record<string, string>, payment: OrderSummary["payment"], paidTotal: number, paymentId?: string): OrderSummary {
  const items = decItems((notes.i1 || "") + (notes.i2 || "") + (notes.i3 || ""));
  const [city, state, pincode] = (notes.loc || "||").split("|");
  const [gw, gm] = (notes.gift || "0|").split("|");
  const addr = (notes.addr || "").split(", ");
  const customer: Customer = { name: notes.name, phone: notes.phone, email: notes.email || undefined, house: addr[0] || "", street: addr.slice(1).join(", "), city, state, pincode, note: notes.note || undefined, giftWrap: gw === "1", giftMessage: gm || undefined };
  const t = computeTotals(items, undefined, {});
  const [subtotal, discount, delivery, giftWrapFee, codFee] = (notes.tot || "").split("|").map(Number);
  return {
    orderId: notes.ff_id, lines: t.lines, subtotal: subtotal || t.subtotal, discount: discount || 0, delivery: delivery || 0, giftWrapFee: giftWrapFee || 0, codFee: codFee || 0,
    total: paidTotal, coupon: notes.coupon || undefined, customer, payment, paymentId, eta: deliveryEstimate(pincode)?.text || genericEta(), createdAt: new Date().toISOString(),
  };
}

/** Owner WhatsApp message — plain text version (used for text mode, email and logs). */
export function ownerMessage(o: OrderSummary) {
  const head = o.payment === "cod" ? "🛍️ NEW COD ORDER – Famous Foods" : "🛍️ NEW PAID ORDER – Famous Foods";
  const pay = o.payment === "cod" ? `Payment: ${formatINR(o.total)} COD – confirm by call` : `Payment: ${formatINR(o.total)} PAID (Razorpay ${o.paymentId})`;
  const items = o.lines.map((l, i) => `${i + 1}. ${l.name} ${l.size} × ${l.qty} – ${formatINR(l.total)}${l.picks ? ` [${l.picks.map((id) => getProduct(id)?.name.replace(/ Masala$/, "") || id).join(", ")}]` : ""}`).join("\n");
  const c = o.customer;
  const extras = [o.giftWrapFee ? `Gift wrap ${formatINR(o.giftWrapFee)}` : "", o.codFee ? `COD fee ${formatINR(o.codFee)}` : ""].filter(Boolean).join(" | ");
  return [
    head, `Order ID: ${o.orderId}`, pay, "Items:", items,
    `Subtotal ${formatINR(o.subtotal)} | Delivery ${formatINR(o.delivery)} | Coupon ${o.coupon || "—"} –${formatINR(o.discount)}${extras ? ` | ${extras}` : ""}`,
    `Customer: ${c.name}, +91 ${c.phone.replace(/^\+?91/, "")}${c.email ? `, ${c.email}` : ""}`,
    `Address: ${[c.house, c.street, c.city].filter(Boolean).join(", ")} ${c.pincode} (${c.state})`,
    c.note ? `Note: ${c.note}` : "", c.giftWrap || c.giftMessage ? `🎁 Gift${c.giftWrap ? " wrap" : ""}${c.giftMessage ? `: "${c.giftMessage}"` : ""}` : "",
  ].filter(Boolean).join("\n");
}
