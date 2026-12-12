import type { Metadata } from "next";
import { Container, TrustBadges } from "@/components/ui/brand";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
import { paymentMode } from "@/lib/server/env";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function Page() {
  const mode = paymentMode();
  return (
    <Container className="pb-20 pt-8 sm:pt-12">
      {/* Shown only until live Razorpay keys are set — never on the live shop */}
      {mode !== "live" && (
        <p role="note" className="mb-6 rounded-xl border border-line-2 bg-beige px-4 py-3 text-sm text-ink">
          {mode === "test" ? "Test mode: Razorpay test keys are active, so no real money is charged." : "Demo mode: online payments aren't switched on yet, so checkout only simulates an order. Nothing is charged or sent."}
        </p>
      )}
      <p className="eyebrow">Secure checkout</p>
      <h1 className="mb-3 mt-1 text-[clamp(32px,4vw,46px)]">Checkout</h1>
      <TrustBadges className="mb-8" />
      <CheckoutClient />
    </Container>
  );
}
