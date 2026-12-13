import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { fssaiNumber } from "@/lib/trust";
import { PolicyPage } from "@/components/Prose";
export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms for using the Famous Foods website and placing orders.", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <PolicyPage title="Terms & Conditions" updated="30 Nov 2026">
      <p>By using this website or placing an order you agree to these terms. The business is operated by Famous Foods, {siteConfig.address.full}. GSTIN {siteConfig.gstin}.{fssaiNumber() && <> FSSAI No. {fssaiNumber()}.</>}</p>
      <h2>Products & prices</h2><p>All prices are in Indian Rupees and include applicable taxes. Product images are representative; natural products vary slightly in colour and texture between batches. We may change prices or availability without notice; the price at checkout applies.</p>
      <h2>Orders</h2><p>An order is confirmed once payment succeeds (or, for Cash on Delivery, once we confirm by phone). We may cancel an order and refund in full if an item is unavailable or a pricing error occurs.</p>
      <h2>Coupons</h2><p>One coupon per order. Coupons have no cash value and may carry a minimum order value and expiry date.</p>
      <h2>Payments</h2><p>Payments are processed securely by Razorpay. We are not responsible for delays caused by banks or payment networks.</p>
      <h2>Delivery & refunds</h2><p>See our <a href="/shipping-policy">Shipping Policy</a> and <a href="/refund-policy">Refund &amp; Cancellation Policy</a>.</p>
      <h2>Allergens & use</h2><p>Our products are made in a facility that handles mustard, sesame, nuts, dairy and gluten-containing ingredients. Please read labels if you have allergies.</p>
      <h2>Governing law</h2><p>These terms are governed by the laws of India, with courts in Mumbai having jurisdiction.</p>
    </PolicyPage>
  );
}
