import type { Metadata } from "next";
import { Container } from "@/components/ui/brand";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export default function Page() {
  return (
    <Container className="py-8 sm:py-12">
      <h1 className="mb-6 text-[2rem] font-bold text-blue-deep">Checkout</h1>
      <CheckoutClient />
    </Container>
  );
}
