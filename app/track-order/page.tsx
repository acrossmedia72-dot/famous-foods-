import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/brand";
import { TrackForm } from "@/components/checkout/TrackForm";
export const metadata: Metadata = { title: "Track or Reorder", description: "Track your Famous Foods order or reorder on WhatsApp with your Order ID.", alternates: { canonical: "/track-order" } };
export default function Page() {
  return (
    <>
      <PageHero title="Track or reorder" outline="Track" eyebrow="Orders" intro="Message us on WhatsApp with your Order ID (it starts with FF-) and we'll reply with your tracking link." />
      <Container className="pb-24"><TrackForm /></Container>
    </>
  );
}
