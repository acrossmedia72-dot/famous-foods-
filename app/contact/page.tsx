import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import faqs from "@/data/faqs.json";
import { waLink } from "@/lib/whatsapp";
import { Container, PageHero } from "@/components/ui/brand";
import { Accordion } from "@/components/ui/motion";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Famous Foods — Mira Road, Mumbai",
  description: `Visit or contact Famous Foods at ${siteConfig.address.full}. Call or WhatsApp ${siteConfig.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const q = encodeURIComponent(`Famous Foods, ${siteConfig.address.full}`);
  return (
    <>
      <PageHero title="Contact us" eyebrow="We're here to help" hindi="संपर्क" intro="Order help, product questions, wholesale or just a hello — we usually reply within a few hours." />
      <Container className="grid gap-8 py-12 lg:grid-cols-[1.3fr_1fr]">
        <ContactForm />
        <aside className="space-y-4">
          <div className="rounded-[16px] bg-ink p-6 text-ivory shadow-soft sm:p-8">
            <h2 className="text-2xl font-bold">Famous Foods</h2>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3"><PinIcon className="mt-0.5 shrink-0 text-turmeric" /><address className="not-italic">{siteConfig.address.full}</address></li>
              <li><a href={`tel:${siteConfig.phoneRaw}`} className="flex gap-3 hover:underline"><PhoneIcon className="shrink-0 text-turmeric" />{siteConfig.phone}</a></li>
              <li><a href={`mailto:${siteConfig.email}`} className="flex gap-3 break-all hover:underline"><MailIcon className="shrink-0 text-turmeric" />{siteConfig.email}</a></li>
              <li className="flex gap-3"><ClockIcon className="shrink-0 text-turmeric" />{siteConfig.hours}</li>
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <a href={waLink("Hi Famous Foods!")} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f8f4e] font-bold text-white"><WhatsAppIcon /> WhatsApp</a>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full bg-blue font-bold text-white">Get directions</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[16px] shadow-soft">
            <iframe title="Map to Famous Foods, Mira Road" src={`https://maps.google.com/maps?q=${q}&z=16&output=embed`} className="h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </aside>
      </Container>
      <Container className="pb-16">
        <h2 className="split-line mb-6 text-2xl font-bold text-blue-deep">Visit our shop</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {["/images/about/shop-counter.svg", "/images/story/whole-spices.svg", "/images/story/birista.svg", "/images/about/packing.svg"].map((s, i) => <div key={s} className="relative aspect-square overflow-hidden rounded-[12px]"><Image src={s} alt={`Inside the Famous Foods shop, photo ${i + 1} (placeholder)`} fill sizes="25vw" className="object-cover" /></div>)}
        </div>
        <div className="mt-12 max-w-3xl"><h2 className="split-line mb-6 text-2xl font-bold text-blue-deep">Quick questions</h2><Accordion items={faqs.filter((f) => ["Orders", "Delivery"].includes(f.group)).slice(0, 4)} /></div>
      </Container>
    </>
  );
}
