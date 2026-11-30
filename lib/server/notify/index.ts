import "server-only";
import type { OrderSummary } from "@/lib/types";
import { sendOwnerWhatsApp } from "./whatsapp";
import { sendOrderEmail } from "./email";

/** Sends the owner WhatsApp + backup email (+ optional customer email). Never throws. */
export async function notifyOrder(o: OrderSummary) {
  const results = await Promise.allSettled([
    sendOwnerWhatsApp(o),
    sendOrderEmail(o),
    o.customer.email && process.env.SEND_CUSTOMER_EMAIL === "true" ? sendOrderEmail(o, o.customer.email, "Thank you! Your Famous Foods ") : Promise.resolve(),
  ]);
  results.forEach((r) => r.status === "rejected" && console.error("[notify]", r.reason));
  return { whatsapp: results[0].status === "fulfilled", email: results[1].status === "fulfilled" };
}
