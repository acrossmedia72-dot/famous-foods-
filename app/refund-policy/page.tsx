import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { PolicyPage } from "@/components/Prose";
export const metadata: Metadata = { title: "Refund & Cancellation Policy", description: "Cancellations, replacements for damaged or wrong items, and refunds at Famous Foods.", alternates: { canonical: "/refund-policy" } };
export default function Page() {
  return (
    <PolicyPage title="Refund & Cancellation Policy" updated="30 Nov 2026">
      <h2>Cancellations</h2><p>You can cancel an order any time before it is dispatched. Message us on WhatsApp ({siteConfig.phone}) with your Order ID. Prepaid orders cancelled before dispatch are refunded in full.</p>
      <h2>Returns</h2><p>Because our products are food, <b>items cannot be returned once opened</b>, and unopened food items cannot be returned for change of mind.</p>
      <h2>Damaged, leaking or wrong items</h2><p>If an item arrives damaged, leaking, expired or is not what you ordered, report it <b>within 48 hours of delivery</b> with a photo (and unboxing video if possible) on WhatsApp or at {siteConfig.email}. We will send a free replacement or refund the item — your choice.</p>
      <h2>Refunds</h2><p>Approved refunds are processed to the original payment method within 5–7 working days through Razorpay. Failed payments that were debited are reversed automatically by your bank in 5–7 working days.</p>
      <h2>Wholesale orders</h2><p>Wholesale and custom-blend orders are governed by the terms agreed in your quotation.</p>
    </PolicyPage>
  );
}
