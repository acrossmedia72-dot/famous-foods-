import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { clients } from "@/lib/catalog";
import testimonials from "@/data/business-testimonials.json";
import { siteConfig } from "@/site.config";
import { waLink } from "@/lib/whatsapp";
import { Container, DiamondMark, SectionHeading } from "@/components/ui/brand";
import { Button, Reveal } from "@/components/ui/motion";
import { CloudIcon, DownloadIcon, HotelIcon, StoreIcon, ChefIcon, UsersIcon, WhatsAppIcon, ArrowRight } from "@/components/ui/icons";
import { WhereOurProductsGo } from "@/components/wholesale/WhereOurProductsGo";
import { WholesaleForm } from "@/components/forms/WholesaleForm";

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

export default function WholesalePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[86svh] items-center overflow-hidden bg-ink pb-20 pt-32 text-white">
        <Image src="/images/banners/wholesale.svg" alt="Bulk bowls of birista, ginger garlic paste, masala and ghee" fill priority sizes="100vw" className="-z-10 object-cover opacity-70" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-blue-deep/40" />
        <Container>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-turmeric">Wholesale & bulk orders</p>
          <h1 className="mt-4 max-w-4xl text-[2.5rem] font-extrabold leading-[1.04] sm:text-[3.5rem] lg:text-[4.5rem]">Bulk supply for kitchens that can&apos;t compromise on taste.</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">Trusted by {siteConfig.stats[1].value}+ restaurants, hotels and caterers across Mumbai and beyond.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#enquiry" variant="red" size="lg" magnetic>Get a Quote <ArrowRight size={20} /></Button>
            <Button href={waLink("Hi Famous Foods sales team, I'd like wholesale prices.")} external variant="outline-light" size="lg"><WhatsAppIcon /> WhatsApp Sales</Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Who we supply" title="Built for professional kitchens." />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[[ChefIcon, "Restaurants"], [HotelIcon, "Hotels & Banquets"], [UsersIcon, "Caterers & Event Kitchens"], [CloudIcon, "Cloud Kitchens"], [StoreIcon, "Retailers & Supermarkets"]].map(([I, t], i) => {
              const Icon = I as typeof ChefIcon;
              return <Reveal key={i} delay={i * 0.05}><div className="flex h-full flex-col items-center rounded-[12px] bg-white p-6 text-center shadow-soft"><span className="grid h-14 w-14 rotate-45 place-items-center rounded-[12px] bg-blue-deep"><Icon className="-rotate-45 text-white" size={26} /></span><p className="mt-5 font-serif text-lg font-semibold">{t as string}</p></div></Reveal>;
            })}
          </div>
        </Container>
      </section>

      <section className="bg-sand/60 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Why buy wholesale from us" title="Numbers your purchase manager will like." className="mb-0" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {["Consistent taste batch after batch", "Bulk packs: 1kg, 5kg, 10kg, 25kg", "Custom masala blends on request", "Reliable scheduled delivery", "GST invoices on every order", "Credit terms for regular partners*"].map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-[12px] bg-white p-4 font-semibold shadow-soft"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 bg-red-deep" />{t}</li>
            ))}
          </ul>
        </Container>
        <Container><p className="mt-4 text-xs text-ink-soft">*Owner to confirm credit terms.</p></Container>
      </section>

      <section id="where" className="scroll-mt-24 py-16 sm:py-24">
        <Container>
          <SectionHeading hindi="हमारे साथी" eyebrow="Where our products go" title="On the menu at places you know." sub="Tap a city on the map to see who we supply there. (Placeholder cards shown until partners agree to be named.)" />
          <WhereOurProductsGo clients={clients} />
        </Container>
      </section>

      <section className="bg-sand/60 py-16 sm:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Bulk range" title="Bulk sizes & minimum orders." sub="Wholesale prices depend on volume and frequency — we share them on request." className="mb-0" />
            <a href={siteConfig.catalogueUrl} className="mb-2 inline-flex h-12 items-center gap-2 rounded-full border-2 border-blue-deep px-5 font-bold text-blue-deep hover:bg-blue-deep hover:text-white" download><DownloadIcon size={20} /> Download catalogue (PDF)</a>
          </div>
          <div className="mt-8 overflow-x-auto rounded-[14px] bg-white shadow-soft">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Bulk product range</caption>
              <thead className="bg-blue-deep text-sm text-white"><tr><th scope="col" className="px-5 py-4">Product</th><th scope="col" className="px-5 py-4">Bulk sizes</th><th scope="col" className="px-5 py-4">MOQ</th><th scope="col" className="px-5 py-4"><span className="sr-only">Action</span></th></tr></thead>
              <tbody className="divide-y divide-ink/10">
                {bulk.map(([p, s, m]) => (
                  <tr key={p}><th scope="row" className="px-5 py-4 font-serif text-lg font-semibold">{p}</th><td className="px-5 py-4 text-ink-soft">{s}</td><td className="px-5 py-4 font-semibold">{m}</td><td className="px-5 py-4 text-right"><a href="#enquiry" className="inline-flex h-10 items-center rounded-full bg-red-deep px-4 text-sm font-bold text-white hover:bg-red">Request price</a></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-soft">Bulk sizes and MOQs are suggestions — owner to confirm.</p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading center eyebrow="How it works" title="From enquiry to regular supply in four steps." />
          <ol className="grid gap-4 md:grid-cols-4">
            {[["Send enquiry", "Fill the form below or WhatsApp us."], ["We call you within 24 hrs", "Understand your menu, volumes and schedule."], ["Free sample for your chef", "Taste it in your own kitchen first."], ["Regular supply begins", "Scheduled deliveries with GST invoices."]].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <li className="relative h-full list-none rounded-[12px] bg-white p-6 shadow-soft">
                  <span className="grid h-12 w-12 rotate-45 place-items-center rounded-[10px] bg-red-deep font-serif text-xl font-bold text-white"><span className="-rotate-45">{i + 1}</span></span>
                  <h3 className="mt-6 text-xl font-bold text-blue-deep">{t}</h3><p className="mt-2 text-ink-soft">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-blue-deep py-16 text-white sm:py-20">
        <Container>
          <SectionHeading light eyebrow="From our partners" title="What chefs and owners say." />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.place} className="rounded-[14px] bg-white/10 p-6 backdrop-blur">
                <blockquote className="font-serif text-xl leading-snug">“{t.quote.replace(/^SAMPLE — /, "")}”</blockquote>
                <figcaption className="mt-5 text-sm"><b>{t.name}</b>, {t.role}<br /><span className="text-white/75">{t.place}</span>{t.sample && <span className="mt-1 block text-xs text-turmeric">Sample testimonial — replace before launch</span>}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section id="enquiry" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24">
        <div aria-hidden className="absolute -left-40 top-10 opacity-[0.06]"><DiamondMark size={500} /></div>
        <Container className="relative grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="Wholesale enquiry" title="Get a quote in 24 hours." sub="Tell us what you need. We'll call you back with prices and send a free sample to your chef." />
            <ul className="diamond-bullet space-y-2 text-ink-soft"><li>Prices tailored to your monthly volume</li><li>GST invoice & scheduled delivery</li><li>Custom blends for signature dishes</li></ul>
          </div>
          <Suspense><WholesaleForm /></Suspense>
        </Container>
      </section>
      <a href="#enquiry" className="fixed bottom-[140px] left-4 z-[54] inline-flex h-12 items-center rounded-full bg-red-deep px-5 font-bold text-white shadow-lift lg:hidden">Get Quote</a>
    </>
  );
}
