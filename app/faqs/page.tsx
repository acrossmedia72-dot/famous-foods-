import type { Metadata } from "next";
import faqs from "@/data/faqs.json";
import { waLink } from "@/lib/whatsapp";
import { Container, PageHero } from "@/components/ui/brand";
import { Accordion } from "@/components/ui/motion";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = { title: "FAQs — Orders, Delivery, Storage, Payments & Wholesale", description: "Answers about ordering, delivery times, shelf life and storage, payments and wholesale supply from Famous Foods.", alternates: { canonical: "/faqs" } };
const groups = ["Orders", "Delivery", "Products & Storage", "Payments", "Wholesale"];

export default function FaqsPage() {
  return (
    <>
      <PageHero title="Frequently asked questions" eyebrow="FAQs" intro="Can't find your answer? WhatsApp us — a real person replies." />
      <Container className="grid gap-10 py-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="FAQ groups" className="lg:sticky lg:top-28 lg:self-start"><ul className="flex flex-wrap gap-2 lg:flex-col">{groups.map((g) => <li key={g}><a href={`#${g.replace(/\W+/g, "-")}`} className="inline-flex h-10 items-center rounded-full bg-sand px-4 text-sm font-bold hover:bg-white">{g}</a></li>)}</ul></nav>
        <div className="space-y-10">
          {groups.map((g) => <section key={g} id={g.replace(/\W+/g, "-")} className="scroll-mt-28"><h2 className="split-line mb-5 text-2xl font-bold text-blue-deep">{g}</h2><Accordion items={faqs.filter((f) => f.group === g)} /></section>)}
          <p className="text-ink-soft">Still stuck? <a href={waLink("Hi Famous Foods, I have a question:")} className="font-bold text-blue-deep underline">Message us on WhatsApp</a>.</p>
        </div>
      </Container>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
