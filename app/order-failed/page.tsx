import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/brand";
import { OrderFailed } from "@/components/checkout/OrderResult";
export const metadata: Metadata = { title: "Payment failed", robots: { index: false } };
export default function Page() { return <Container className="pb-20 pt-36 sm:pt-44"><Suspense><OrderFailed /></Suspense></Container>; }
