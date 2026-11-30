import "server-only";
import type { OrderSummary } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { ownerMessage } from "../order";

/**
 * WhatsApp sender — one swappable module.
 * WHATSAPP_PROVIDER = "meta" (default, WhatsApp Cloud API) | "interakt" | "aisensy" | "wati" | "log"
 * Meta template params cannot contain new lines, so the template body (see README) holds the line breaks.
 */
const oneLine = (s: string) => s.replace(/\s*\n\s*/g, " | ").replace(/\s{4,}/g, "   ").slice(0, 1000);

function templateParams(o: OrderSummary) {
  const c = o.customer;
  return [
    o.orderId,
    o.payment === "cod" ? `${formatINR(o.total)} COD – confirm by call` : `${formatINR(o.total)} PAID (Razorpay ${o.paymentId})`,
    oneLine(o.lines.map((l, i) => `${i + 1}. ${l.name} ${l.size} × ${l.qty} – ${formatINR(l.total)}`).join("\n")),
    `Subtotal ${formatINR(o.subtotal)} | Delivery ${formatINR(o.delivery)} | Coupon ${o.coupon || "—"} –${formatINR(o.discount)}`,
    `${c.name}, +91 ${c.phone.replace(/^\+?91/, "")}`,
    oneLine(`${[c.house, c.street, c.city].filter(Boolean).join(", ")} ${c.pincode}`),
    oneLine([c.note, c.giftWrap || c.giftMessage ? `Gift: ${c.giftMessage || "wrap"}` : ""].filter(Boolean).join(" · ") || "—"),
  ];
}

async function sendMeta(o: OrderSummary, to: string) {
  const token = process.env.WHATSAPP_TOKEN, phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) throw new Error("WHATSAPP_TOKEN / WHATSAPP_PHONE_NUMBER_ID not set");
  const mode = process.env.WHATSAPP_MODE || "template";
  const body = mode === "text"
    ? { messaging_product: "whatsapp", to, type: "text", text: { body: ownerMessage(o) } } // only works inside the 24h customer-service window
    : { messaging_product: "whatsapp", to, type: "template", template: { name: process.env.WHATSAPP_TEMPLATE_NAME || "new_order_alert", language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" }, components: [{ type: "body", parameters: templateParams(o).map((text) => ({ type: "text", text })) }] } };
  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`WhatsApp Cloud API ${res.status}: ${await res.text()}`);
}

async function sendInterakt(o: OrderSummary, to: string) {
  const key = process.env.WHATSAPP_TOKEN; // Interakt API key (base64 of key:)
  const res = await fetch("https://api.interakt.ai/v1/public/message/", {
    method: "POST", headers: { Authorization: `Basic ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ countryCode: "+91", phoneNumber: to.replace(/^91/, ""), type: "Template", template: { name: process.env.WHATSAPP_TEMPLATE_NAME || "new_order_alert", languageCode: process.env.WHATSAPP_TEMPLATE_LANG || "en", bodyValues: templateParams(o) } }),
  });
  if (!res.ok) throw new Error(`Interakt ${res.status}: ${await res.text()}`);
}

async function sendAiSensy(o: OrderSummary, to: string) {
  const res = await fetch("https://backend.aisensy.com/campaign/t1/api/v2", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ apiKey: process.env.WHATSAPP_TOKEN, campaignName: process.env.WHATSAPP_TEMPLATE_NAME || "new_order_alert", destination: to, userName: "Famous Foods", templateParams: templateParams(o) }),
  });
  if (!res.ok) throw new Error(`AiSensy ${res.status}: ${await res.text()}`);
}

async function sendWati(o: OrderSummary, to: string) {
  const base = process.env.WATI_API_URL; // e.g. https://live-server-XXXX.wati.io
  const res = await fetch(`${base}/api/v1/sendTemplateMessage?whatsappNumber=${to}`, {
    method: "POST", headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ template_name: process.env.WHATSAPP_TEMPLATE_NAME || "new_order_alert", broadcast_name: "orders", parameters: templateParams(o).map((value, i) => ({ name: String(i + 1), value })) }),
  });
  if (!res.ok) throw new Error(`WATI ${res.status}: ${await res.text()}`);
}

export async function sendOwnerWhatsApp(o: OrderSummary) {
  const to = (process.env.OWNER_WHATSAPP_NUMBER || "917738903750").replace(/\D/g, "");
  const provider = process.env.WHATSAPP_PROVIDER || (process.env.WHATSAPP_TOKEN ? "meta" : "log");
  if (provider === "log") { console.info("[whatsapp:log]\n" + ownerMessage(o)); return; }
  if (provider === "interakt") return sendInterakt(o, to);
  if (provider === "aisensy") return sendAiSensy(o, to);
  if (provider === "wati") return sendWati(o, to);
  return sendMeta(o, to);
}
