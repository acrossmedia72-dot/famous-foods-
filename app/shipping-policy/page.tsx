import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { PolicyPage } from "@/components/Prose";
export const metadata: Metadata = { title: "Shipping Policy", description: "Dispatch times, delivery zones and charges for Famous Foods orders across India.", alternates: { canonical: "/shipping-policy" } };
export default function Page() {
  const d = siteConfig.delivery;
  return (
    <PolicyPage title="Shipping Policy" updated="30 Nov 2026">
      <p>We ship across India from our shop in {siteConfig.address.line2}, {siteConfig.address.city}.</p>
      <h2>Dispatch</h2><p>Orders are packed and dispatched within 24 hours (Monday–Saturday, excluding public holidays). Orders placed after 6 pm or on Sundays are dispatched the next working day.</p>
      <h2>Delivery times</h2>
      <ul><li><b>{d.sameCity.label}:</b> {d.sameCity.minDays}–{d.sameCity.maxDays} working days</li><li><b>{d.metro.label}</b> (Delhi, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad): {d.metro.minDays}–{d.metro.maxDays} working days</li><li><b>{d.rest.label}:</b> {d.rest.minDays}–{d.rest.maxDays} working days</li></ul>
      <p>Remote areas, the North-East and J&amp;K may take longer. Delivery dates shown on the site are estimates.</p>
      <h2>Charges</h2><p>Delivery is <b>free on orders of ₹{siteConfig.freeShippingThreshold} and above</b> (after discounts). Below that, a flat fee of ₹{siteConfig.deliveryFee} applies.{siteConfig.codEnabled && ` Cash on Delivery carries an extra ₹${siteConfig.codFee} fee.`}</p>
      <h2>Tracking</h2><p>Once dispatched, message us on WhatsApp ({siteConfig.phone}) with your Order ID and we will share your courier tracking link.</p>
      <h2>Packaging</h2><p>Glass jars and liquids are bubble-wrapped. If a parcel arrives visibly damaged, please record a short unboxing video and see our <a href="/refund-policy">Refund &amp; Cancellation Policy</a>.</p>
    </PolicyPage>
  );
}
