import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import faqs from "@/data/faqs.json";
import { waLink } from "@/lib/whatsapp";
import { Container, PageHero } from "@/components/ui/brand";
import { Accordion } from "@/components/ui/motion";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SectionLabel } from "@/components/fx/Text";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Famous Foods — Mira Road, Mumbai",
  description: `Visit or contact Famous Foods at ${siteConfig.address.full}. Call or WhatsApp ${siteConfig.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const q = encodeURIComponent(`Famous Foods, ${siteConfig.address.full}`);
  const rows = [
    { href: `tel:${siteConfig.phoneRaw}`, label: "Call", value: siteConfig.phone, Icon: PhoneIcon, ext: false },
    { href: waLink("Hi Famous Foods!"), label: "WhatsApp", value: "Chat with us", Icon: WhatsAppIcon, ext: true },
    { href: `mailto:${siteConfig.email}`, label: "Email", value: siteConfig.email, Icon: MailIcon, ext: false },
    { href: `https://www.google.com/maps/dir/?api=1&destination=${q}`, label: "Visit", value: siteConfig.address.full, Icon: PinIcon, ext: true },
  ];
  return (
    <>
      <PageHero title="Contact us" outline="Contact" eyebrow="We're here to help" hindi="संपर्क" intro="Order help, product questions, wholesale or just a hello — we usually reply within a few hours." />
      <Container className="grid gap-6 pb-12 lg:grid-cols-[1.3fr_1fr]">
        <ContactForm />
        <aside className="space-y-4">
          <div className="glass-strong overflow-hidden rounded-[28px]">
            <div className="border-b border-line p-6"><p className="mono-label text-dim">[ Famous Foods ]</p><p className="mt-2 flex items-center gap-2 text-sm text-dim"><ClockIcon size={16} className="text-blue-glow" />{siteConfig.hours}</p></div>
            <ul className="divide-y divide-line">
              {rows.map(({ href, label, value, Icon, ext }) => (
                <li key={label}>
                  <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="spotlight group flex min-h-[76px] items-center gap-4 px-6 py-4 transition hover:bg-surface-2">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-2 text-blue-glow transition group-hover:border-blue-glow/60 group-hover:shadow-[0_0_20px_-4px_var(--blue-glow)]"><Icon size={18} /></span>
                    <span className="min-w-0 flex-1"><span className="mono-label block text-[10px] text-dim">{label}</span><span className="mt-0.5 block break-words text-text">{value}</span></span>
                    <span aria-hidden className="text-dim transition group-hover:translate-x-1 group-hover:text-blue-glow">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-line">
            <iframe title="Map to Famous Foods, Mira Road" src={`https://maps.google.com/maps?q=${q}&z=16&output=embed`} className="map-dark h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-[130%] rotate-45 bg-blue-glow shadow-[0_0_20px_var(--blue-glow)]" />
          </div>
        </aside>
      </Container>
      <Container className="pb-20 pt-8">
        <SectionLabel n={1} label="Visit our shop" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[1, 2, 3, 4].map((n) => <div key={n} className="overflow-hidden rounded-[22px] border border-line"><MediaSlot id={`CONTACT-SHOP-0${n}`} ratio="1:1" label="Inside the shop" sizes="25vw" /></div>)}
        </div>
        <div className="mt-16 max-w-3xl"><SectionLabel n={2} label="Quick questions" /><Accordion items={faqs.filter((f) => ["Orders", "Delivery"].includes(f.group)).slice(0, 4)} /></div>
      </Container>
    </>
  );
}
