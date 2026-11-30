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
      <PageHero title="Frequently asked questions" outline="FAQ" eyebrow="FAQs" intro="Can't find your answer? WhatsApp us — a real person replies." />
      <Container className="grid gap-10 pb-24 lg:grid-cols-[220px_1fr]">
        <nav aria-label="FAQ groups" className="lg:sticky lg:top-28 lg:self-start"><ul className="flex flex-wrap gap-2 lg:flex-col">{groups.map((g) => <li key={g}><a href={`#${g.replace(/\W+/g, "-")}`} className="glass mono-label inline-flex h-10 items-center rounded-full px-4 text-[10.5px] hover:border-blue-glow/50 hover:text-blue-glow">{g}</a></li>)}</ul></nav>
        <div className="space-y-10">
          {groups.map((g, gi) => <section key={g} id={g.replace(/\W+/g, "-")} className="scroll-mt-28"><p className="mono-label text-blue-glow">[ 0{gi + 1} ]</p><h2 className="mb-6 mt-1 type-h3 uppercase text-text">{g}</h2><Accordion items={faqs.filter((f) => f.group === g)} /></section>)}
          <p className="text-dim">Still stuck? <a href={waLink("Hi Famous Foods, I have a question:")} className="font-medium text-blue-glow underline">Message us on WhatsApp</a>.</p>
        </div>
      </Container>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
