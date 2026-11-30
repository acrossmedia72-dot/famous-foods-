import type { Metadata } from "next";
import { Suspense } from "react";
import { clients } from "@/lib/catalog";
import testimonials from "@/data/business-testimonials.json";
import { siteConfig } from "@/site.config";
import { waLink } from "@/lib/whatsapp";
import { Container, DiamondMark, SectionHeading } from "@/components/ui/brand";
import { Button, Reveal } from "@/components/ui/motion";
import { CloudIcon, DownloadIcon, HotelIcon, StoreIcon, ChefIcon, UsersIcon, WhatsAppIcon } from "@/components/ui/icons";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SectionLabel, SplitReveal, Scramble } from "@/components/fx/Text";
import { HowItWorks } from "@/components/wholesale/HowItWorks";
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
    <div data-tone="wholesale">
      <section data-tone="wholesale" className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_75%_40%,rgba(175,38,32,.45),transparent_70%),radial-gradient(ellipse_40%_40%_at_10%_80%,rgba(255,74,61,.18),transparent_70%)]" />
        <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Scramble className="mono-label text-red-glow" text="[ B2B / BULK SUPPLY ]" />
            <SplitReveal as="h1" className="mt-5 text-[clamp(44px,6.6vw,104px)] uppercase leading-[0.92] text-text">Bulk supply for kitchens that can&apos;t compromise on taste.</SplitReveal>
            <p className="mt-6 max-w-2xl text-lg text-dim">Trusted by {siteConfig.stats[1].value}+ restaurants, hotels and caterers across Mumbai and beyond.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#enquiry" variant="red" size="lg" magnetic label="Get a Quote">Get a Quote</Button>
              <Button href={waLink("Hi Famous Foods sales team, I'd like wholesale prices.")} external variant="ghost" size="lg"><WhatsAppIcon /> WhatsApp Sales</Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-red-glow/20 shadow-[0_0_80px_-20px_rgba(255,74,61,.55)]">
            <MediaSlot id="WHOLESALE-HERO" type="video" ratio="16:9" priority label="Commercial kitchen, bulk packing" sizes="(max-width:1024px) 100vw, 45vw" />
          </div>
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container>
          <SectionHeading n={1} eyebrow="Who we supply" title="Built for professional kitchens." />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[[ChefIcon, "Restaurants"], [HotelIcon, "Hotels & Banquets"], [UsersIcon, "Caterers & Event Kitchens"], [CloudIcon, "Cloud Kitchens"], [StoreIcon, "Retailers & Supermarkets"]].map(([I, t], i) => {
              const Icon = I as typeof ChefIcon;
              return (
                <Reveal key={i} delay={i * 0.05} className={i === 4 ? "col-span-2 sm:col-span-1" : ""}>
                  <div className="spotlight spotlight-red glass flex h-full min-h-[170px] flex-col justify-between rounded-[22px] p-5">
                    <span className="spot-fill" aria-hidden />
                    <div className="flex items-start justify-between"><Icon className="text-red-glow" size={26} /><span className="font-mono text-xs text-dim">0{i + 1}</span></div>
                    <p className="mt-6 font-display text-base font-semibold uppercase leading-tight">{t as string}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading n={2} eyebrow="Why buy wholesale from us" title="Numbers your purchase manager will like." className="mb-4" />
            <p className="mono-label text-[10px] text-dim">*Owner to confirm credit terms.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {["Consistent taste batch after batch", "Bulk packs: 1kg, 5kg, 10kg, 25kg", "Custom masala blends on request", "Reliable scheduled delivery", "GST invoices on every order", "Credit terms for regular partners*"].map((t, i) => (
              <li key={t} className="spotlight spotlight-red glass flex items-start gap-3 rounded-[18px] p-5 font-medium"><span className="font-mono text-sm text-red-glow">0{i + 1}</span>{t}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="where" className="relative scroll-mt-24 py-16 sm:py-24">
        <Container>
          <SectionHeading n={3} hindi="हमारे साथी" eyebrow="Where our products go" title="On the menu at places you know." sub="Tap a city on the map to see who we supply there. (Placeholder cards shown until partners agree to be named.)" />
          <WhereOurProductsGo clients={clients} />
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading n={4} eyebrow="Bulk range" title="Bulk sizes & minimum orders." sub="Wholesale prices depend on volume and frequency — we share them on request." className="mb-0" />
            <a href={siteConfig.catalogueUrl} className="btn btn-ghost mb-2 inline-flex h-12 items-center gap-2 rounded-full px-5 font-medium" download><DownloadIcon size={18} /><span className="btn-txt">Download catalogue (PDF)</span></a>
          </div>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-y-2 text-left">
              <caption className="sr-only">Bulk product range</caption>
              <thead><tr className="mono-label text-dim"><th scope="col" className="px-5 pb-2 font-normal">Product</th><th scope="col" className="px-5 pb-2 font-normal">Bulk sizes</th><th scope="col" className="px-5 pb-2 font-normal">MOQ</th><th scope="col" className="px-5 pb-2"><span className="sr-only">Action</span></th></tr></thead>
              <tbody>
                {bulk.map(([p, sz, m], i) => (
                  <tr key={p} className="group">
                    <th scope="row" className="rounded-l-[18px] border-y border-l border-line bg-surface px-5 py-4 text-left font-medium transition group-hover:border-red-glow/40 group-hover:bg-surface-2"><span className="mr-3 font-mono text-xs text-red-glow">0{i + 1}</span>{p}</th>
                    <td className="border-y border-line bg-surface px-5 py-4 font-mono text-sm text-dim transition group-hover:border-red-glow/40 group-hover:bg-surface-2">{sz}</td>
                    <td className="border-y border-line bg-surface px-5 py-4 font-mono text-sm text-text transition group-hover:border-red-glow/40 group-hover:bg-surface-2">{m}</td>
                    <td className="rounded-r-[18px] border-y border-r border-line bg-surface px-5 py-3 text-right transition group-hover:border-red-glow/40 group-hover:bg-surface-2"><a href="#enquiry" className="btn btn-red inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold">Request price</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mono-label mt-3 text-[10px] text-dim">Bulk sizes and MOQs are suggestions — owner to confirm.</p>
        </Container>
      </section>

      <section className="relative py-16 sm:py-24">
        <Container>
          <SectionHeading n={5} center eyebrow="How it works" title="From enquiry to regular supply in four steps." />
          <HowItWorks steps={[["Send enquiry", "Fill the form below or WhatsApp us."], ["We call you within 24 hrs", "Understand your menu, volumes and schedule."], ["Free sample for your chef", "Taste it in your own kitchen first."], ["Regular supply begins", "Scheduled deliveries with GST invoices."]]} />
        </Container>
      </section>

      <section className="relative overflow-hidden py-16 sm:py-24">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(175,38,32,.28),transparent_70%)]" />
        <Container className="relative">
          <SectionLabel n={6} label="From our partners" />
          <SplitReveal className="h-section mb-12 uppercase text-text">What chefs and owners say.</SplitReveal>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.place} className="spotlight spotlight-red glass rounded-[24px] p-6 sm:p-7">
                <blockquote className="font-accent text-2xl italic leading-tight">“{t.quote.replace(/^SAMPLE — /, "")}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4 text-sm"><b className="font-medium">{t.name}</b>, {t.role}<br /><span className="text-dim">{t.place}</span>{t.sample && <span className="mono-label mt-2 block text-[10px] text-saffron">Sample testimonial — replace before launch</span>}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section id="enquiry" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24">
        <div aria-hidden className="absolute -left-40 top-10 opacity-[0.05]"><DiamondMark size={500} mono="white" /></div>
        <Container className="relative grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading n={7} eyebrow="Wholesale enquiry" title="Get a quote in 24 hours." sub="Tell us what you need. We'll call you back with prices and send a free sample to your chef." />
            <ul className="diamond-bullet space-y-2 text-dim"><li>Prices tailored to your monthly volume</li><li>GST invoice & scheduled delivery</li><li>Custom blends for signature dishes</li></ul>
          </div>
          <Suspense><WholesaleForm /></Suspense>
        </Container>
      </section>
      <a href="#enquiry" className="btn btn-red fixed bottom-[156px] left-4 z-[54] inline-flex h-12 items-center rounded-full px-5 font-semibold shadow-[0_0_30px_-6px_rgba(255,74,61,.8)] lg:hidden">Get Quote</a>
    </div>
  );
}
