import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/brand";
import { OrderSuccess } from "@/components/checkout/OrderResult";
export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };
export default function Page() { return <Container className="pb-20 pt-32 sm:pt-36"><Suspense><OrderSuccess /></Suspense></Container>; }
