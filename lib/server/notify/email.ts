import "server-only";
import type { OrderSummary } from "@/lib/types";
import { ownerMessage } from "../order";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Backup copy of every order to ORDER_EMAIL via Resend (EMAIL_API_KEY). */
export async function sendOrderEmail(o: OrderSummary, to = process.env.ORDER_EMAIL || "Famousfoodsin@gmail.com", subjectPrefix = "") {
  const key = process.env.EMAIL_API_KEY;
  const text = ownerMessage(o);
  if (!key) { console.info("[email:log] would email", to); return; }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "Famous Foods Orders <onboarding@resend.dev>", to: [to],
      subject: `${subjectPrefix}${o.payment === "cod" ? "COD" : "Paid"} order ${o.orderId} – ₹${o.total} – ${o.customer.name}`,
      text, html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#14181F"><div style="height:4px;width:120px;background:linear-gradient(90deg,#048ECF 50%,#AF2620 50%)"></div><pre style="font-family:inherit;white-space:pre-wrap">${esc(text)}</pre></div>`,
      reply_to: o.customer.email || undefined,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
