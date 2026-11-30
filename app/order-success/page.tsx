import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/brand";
import { OrderSuccess } from "@/components/checkout/OrderResult";
export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };
export default function Page() { return <Container className="py-8 sm:py-12"><Suspense><OrderSuccess /></Suspense></Container>; }
