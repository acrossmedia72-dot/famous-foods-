import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { PolicyPage } from "@/components/Prose";
export const metadata: Metadata = { title: "Privacy Policy", description: "How Famous Foods collects, uses and protects your personal information.", alternates: { canonical: "/privacy-policy" } };
export default function Page() {
  return (
    <PolicyPage title="Privacy Policy" updated="30 Nov 2026">
      <p>Famous Foods (&quot;we&quot;, &quot;us&quot;) runs this website. This policy explains what we collect and why, in line with India&apos;s Digital Personal Data Protection Act, 2023.</p>
      <h2>What we collect</h2><ul><li>Order details: name, mobile number, email (optional), delivery address, items and notes.</li><li>Enquiry and contact form details.</li><li>Payment information is collected and processed by Razorpay — we never see or store your card or UPI details.</li><li>With your consent, anonymous analytics (Google Analytics, Meta Pixel, Microsoft Clarity).</li></ul>
      <h2>How we use it</h2><ul><li>To process, deliver and support your order (including sending order details to our WhatsApp Business and email).</li><li>To reply to enquiries and, if you opt in, send offers and recipes.</li><li>To improve the website.</li></ul>
      <h2>Your browser</h2><p>Your cart, wishlist and saved checkout details are stored in your own browser (localStorage) so they survive a refresh. You can clear them any time by clearing site data.</p>
      <h2>Sharing</h2><p>We share data only with service providers needed to run the shop: Razorpay (payments), Meta / WhatsApp (order notifications), our email provider, and courier partners. We never sell your data.</p>
      <h2>Your rights</h2><p>You can ask us to access, correct or delete your data by writing to {siteConfig.email}.</p>
      <h2>Contact</h2><p>{siteConfig.address.full} · {siteConfig.phone} · {siteConfig.email}</p>
    </PolicyPage>
  );
}
