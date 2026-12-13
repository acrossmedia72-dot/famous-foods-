import type { Metadata } from "next";
import { Suspense } from "react";
import { clients } from "@/lib/catalog";
import testimonials from "@/data/business-testimonials.json";
import { siteConfig } from "@/site.config";
import { waLink } from "@/lib/whatsapp";
import { Container, SectionHeading } from "@/components/ui/brand";
import { Button } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { CloudIcon, DownloadIcon, HotelIcon, StoreIcon, ChefIcon, UsersIcon, WhatsAppIcon } from "@/components/ui/icons";
import { WhereOurProductsGo } from "@/components/wholesale/WhereOurProductsGo";
import { WholesaleForm } from "@/components/forms/WholesaleForm";
import { HowItWorks } from "@/components/wholesale/HowItWorks";

export const metadata: Metadata = {
  title: "Wholesale Birista, Ginger Garlic Paste & Masalas for Restaurants",
  description: "Bulk supply of birista, ginger garlic paste, ready-to-cook masalas, ghee, pickles and chai patti for restaurants, hotels, caterers, cloud kitchens and retailers. 1kg to 25kg packs, GST invoices, free samples.",
  alternates: { canonical: "/wholesale" },
};

const bulk = [
  ["Ginger Garlic Paste", "1kg · 5kg · 10kg · 25kg", "10kg"],
  ["Fresh Fried Onions (Birista)", "1kg · 5kg · 10kg · 25kg", "5kg"],
  ["Veg Ready-to-Cook Masalas", "1kg · 5kg", "5kg (mix allowed)"],
  ["Non-Veg Ready-to-Cook Masalas", "1kg · 5kg", "5kg (mix allowed)"],
  ["Pickles", "1kg · 5kg · 10kg", "5kg"],
  ["Desi Cow Ghee", "1L · 5L · 15L tin", "5L"],
  ["Chai Patti", "1kg · 5kg · 25kg", "10kg"],
];

// "Trusted by" / partner places and business testimonials appear only once real entries exist.
const realClients = clients.filter((c) => !c.placeholder);
const realTestimonials = testimonials.filter((t) => !t.sample);
const section = "py-12 sm:py-20";

export default function WholesalePage() {
  return (
    <>
      <section className="border-b border-line bg-beige py-10 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Wholesale &amp; bulk supply</p>
            <h1 className="h-hero mt-2">Bulk supply for kitchens that can&apos;t compromise on taste.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">For restaurants, hotels, caterers, cloud kitchens and retailers. Bulk packs, consistent batches and GST invoices.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#enquiry" size="lg">Get a Quote</Button>
              <Button href={waLink("Hi Famous Foods sales team, I'd like wholesale prices.")} external variant="outline" size="lg"><WhatsAppIcon size={20} /> WhatsApp Sales</Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-[20px] border border-line">
            <MediaSlot id="WHOLESALE-HERO" ratio="4:3" priority label="Wholesale – bulk packs" alt="Bulk tubs of birista, ginger garlic paste and masala ready for restaurant supply" sizes="(max-width:1024px) 100vw, 560px" />
          </div>
        </Container>
      </section>

      <section className={section}>
        <Container>
          <SectionHeading eyebrow="Who we supply" title="Built for professional kitchens" />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[[ChefIcon, "Restaurants"], [HotelIcon, "Hotels & Banquets"], [UsersIcon, "Caterers & Event Kitchens"], [CloudIcon, "Cloud Kitchens"], [StoreIcon, "Retailers & Supermarkets"]].map(([I, t], i) => {
              const Icon = I as typeof ChefIcon;
              return <li key={i} className={`card flex flex-col items-center gap-3 rounded-2xl p-5 text-center ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}><span className="grid h-12 w-12 place-items-center rounded-full bg-beige text-primary"><Icon size={24} /></span><span className="font-semibold">{t as string}</span></li>;
            })}
          </ul>
        </Container>
      </section>

      <section className={`${section} bg-beige`}>
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <SectionHeading eyebrow="Why buy wholesale from us" title="What your purchase manager will like" className="mb-0" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {["Consistent taste batch after batch", "Bulk packs: 1kg, 5kg, 10kg, 25kg", "Custom masala blends on request", "Reliable scheduled delivery", "GST invoices on every order", "Credit terms for regular partners (on approval)"].map((t) => (
              <li key={t} className="card flex items-start gap-3 rounded-2xl p-4 font-medium"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />{t}</li>
            ))}
          </ul>
        </Container>
      </section>

      {realClients.length > 0 && (
        <section id="where" className={`${section} scroll-mt-24`}>
          <Container>
            <SectionHeading eyebrow="Trusted by" title="Where our products go" />
            <WhereOurProductsGo clients={realClients} />
          </Container>
        </section>
      )}

      <section className={section}>
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Bulk range" title="Bulk sizes & minimum orders" sub="Wholesale prices depend on volume and frequency — we share them on request." className="mb-0" />
            <a href={siteConfig.catalogueUrl} className="btn btn-outline h-12 px-5" download><DownloadIcon size={18} />Download catalogue (PDF)</a>
          </div>
          <div className="card overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[620px] text-left">
              <caption className="sr-only">Bulk product range</caption>
              <thead className="bg-beige text-sm"><tr><th scope="col" className="px-5 py-3.5 font-semibold">Product</th><th scope="col" className="px-5 py-3.5 font-semibold">Bulk sizes</th><th scope="col" className="px-5 py-3.5 font-semibold">MOQ</th><th scope="col" className="px-5 py-3.5"><span className="sr-only">Action</span></th></tr></thead>
              <tbody className="divide-y divide-line">
                {bulk.map(([p, sz, m]) => (
                  <tr key={p}><th scope="row" className="px-5 py-4 font-semibold">{p}</th><td className="px-5 py-4 text-muted">{sz}</td><td className="px-5 py-4">{m}</td><td className="px-5 py-3 text-right"><a href="#enquiry" className="btn btn-outline h-10 px-4 text-sm">Request price</a></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className={`${section} bg-beige`}>
        <Container>
          <SectionHeading center eyebrow="How it works" title="From enquiry to regular supply" />
          <HowItWorks steps={[["Send an enquiry", "Fill the form below or WhatsApp us."], ["We call within 24 hours", "We understand your menu, volumes and schedule."], ["Free sample for your chef", "Taste it in your own kitchen first."], ["Regular supply begins", "Scheduled deliveries with GST invoices."]]} />
        </Container>
      </section>

      {realTestimonials.length > 0 && (
        <section className={section}>
          <Container>
            <SectionHeading eyebrow="From our partners" title="What chefs and owners say" />
            <div className="grid gap-5 md:grid-cols-3">
              {realTestimonials.map((t) => (
                <figure key={t.place} className="card rounded-2xl p-6">
                  <blockquote className="font-display text-lg leading-snug">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm"><b>{t.name}</b>, {t.role}<br /><span className="text-muted">{t.place}</span></figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section id="enquiry" className={`${section} scroll-mt-24`}>
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="Wholesale enquiry" title="Get a quote in 24 hours" sub="Tell us what you need. We'll call you back with prices and send a free sample to your chef." />
            <ul className="diamond-bullet space-y-2 text-muted"><li>Prices tailored to your monthly volume</li><li>GST invoice &amp; scheduled delivery</li><li>Custom blends for signature dishes</li></ul>
            <p className="mt-6 text-sm text-muted">Prefer to talk? Call <a href={`tel:${siteConfig.phoneRaw}`} className="font-semibold text-second-text">{siteConfig.phone}</a> or email <a href={`mailto:${siteConfig.email}`} className="font-semibold text-second-text break-all">{siteConfig.email}</a>.</p>
          </div>
          <Suspense><WholesaleForm /></Suspense>
        </Container>
      </section>
    </>
  );
}
