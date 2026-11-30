import type { Metadata } from "next";
import { Container } from "@/components/ui/brand";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export default function Page() {
  return (
    <Container className="pb-20 pt-32 sm:pt-36">
      <p className="mono-label text-dim">[ Secure checkout ]</p>
      <h1 className="mb-8 mt-2 text-[clamp(40px,6vw,80px)] uppercase leading-[0.9] text-text">Checkout</h1>
      <CheckoutClient />
    </Container>
  );
}
