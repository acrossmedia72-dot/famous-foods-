import Image from "next/image";
import Link from "next/link";
import { categories, clients, getProduct, productsInCategory, products, recipes } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { minPrice, unitPrice } from "@/lib/pricing";
import { siteConfig } from "@/site.config";
import faqs from "@/data/faqs.json";
import { Container, DiamondMark, SectionHeading, VegDot } from "@/components/ui/brand";
import { Accordion, Button, Counter, Marquee, Reveal } from "@/components/ui/motion";
import { ArrowRight, InstagramIcon, LeafIcon, LockIcon, ShieldIcon, SparkIcon, TruckIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Hero } from "@/components/home/Hero";
import { Bestsellers } from "@/components/home/Bestsellers";
import { MakingOf } from "@/components/home/MakingOf";
import { VegSwitcher } from "@/components/home/VegSwitcher";
import { Reviews } from "@/components/home/Reviews";
import { RecipeCard } from "@/components/home/RecipeCard";
import { AddAllButton } from "@/components/product/AddAll";
import { NewsletterForm } from "@/components/forms/Newsletter";
import { JsonLd } from "@/components/JsonLd";
import { waLink } from "@/lib/whatsapp";

export default function Home() {
  const kit = getProduct("the-biryani-kit")!;
  const kitPrice = unitPrice(kit, kit.variants[0].size)!;
  const homeFaqs = faqs.filter((f) => f.home);
  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section id="trust" aria-label="Our promises" className="border-b border-ink/5 bg-ivory">
        <Container>
          <ul className="flex snap-x gap-6 overflow-x-auto py-5 text-sm font-semibold no-scrollbar lg:justify-between">
            {[[LeafIcon, "No added preservatives*"], [SparkIcon, "Small-batch fresh"], [ShieldIcon, "Hygienically packed"], [TruckIcon, "Pan-India delivery"], [LockIcon, "Secure UPI & card payments"]].map(([I, t], i) => {
              const Icon = I as typeof LeafIcon;
              return <li key={i} className="flex shrink-0 snap-start items-center gap-2"><span className="grid h-9 w-9 rotate-45 place-items-center rounded-[8px] bg-sand"><Icon size={18} className="-rotate-45 text-blue-deep" /></span>{t as string}</li>;
            })}
          </ul>
        </Container>
      </section>

      {/* Shop by category */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading hindi="खरीदें" eyebrow="Shop by category" title="Seven kitchen essentials, one trusted name." sub="Everything that makes Indian food taste like home — made fresh, packed honestly." />
          <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-7">
            {categories.filter((c) => c.id !== "combos").map((c, i) => {
              const from = Math.min(...productsInCategory(c.id).map(minPrice));
              return (
                <Reveal key={c.id} delay={i * 0.05} className="w-[62vw] max-w-[240px] shrink-0 snap-start sm:w-auto sm:max-w-none">
                  <Link href={`/shop/${c.id}`} className="group flex h-full flex-col items-center rounded-[12px] bg-sand px-3 pb-5 pt-6 text-center transition hover:bg-white hover:shadow-lift">
                    <span className="diamond-mask relative aspect-square w-[85%] overflow-hidden"><Image src={c.image} alt={c.name} fill sizes="200px" className="object-cover transition duration-700 group-hover:scale-110" /></span>
                    <span className="mt-4 flex items-center gap-1.5 font-serif text-lg font-semibold leading-tight text-blue-deep">{c.isVeg !== undefined && <VegDot veg={c.isVeg} size={13} />}{c.short}</span>
                    <span className="mt-1 text-sm text-ink-soft">from <b className="text-red">{formatINR(from)}</b></span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Bestsellers */}
      <section className="bg-sand/60 py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Bestsellers" title="What Mumbai's kitchens reorder most." />
          <Bestsellers products={products.filter((p) => p.category !== "combos")} />
        </Container>
      </section>

      {/* Biryani Kit banner */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[20px] bg-ink text-ivory">
            <Image src="/images/banners/biryani-kit.svg" alt="Dum biryani with birista, ghee and ginger garlic paste in brass bowls" fill sizes="(max-width: 1280px) 100vw, 1280px" className="-z-10 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/10" />
            <div className="steam -z-10" aria-hidden><span style={{ left: "62%" }} /><span style={{ left: "68%" }} /><span style={{ left: "74%" }} /></div>
            <div className="max-w-xl p-8 sm:p-12 lg:p-16">
              <p lang="hi" className="font-deva text-xl text-turmeric">दम</p>
              <h2 className="mt-1 text-[2rem] font-extrabold sm:text-[3.5rem]">The Biryani Kit</h2>
              <p className="mt-4 text-lg text-ivory/85">Everything for a perfect dum biryani in one box: Biryani Masala + Birista + Ginger Garlic Paste + Desi Ghee. <b className="text-turmeric">Save 15%.</b></p>
              <p className="mt-6 text-3xl font-extrabold">{formatINR(kitPrice.price)} <span className="text-lg font-normal text-ivory/60 line-through">{formatINR(kitPrice.mrp)}</span></p>
              <div className="mt-6 flex flex-wrap gap-3">
                <AddAllButton items={[{ id: kit.id, size: kit.variants[0].size }]} label="Add kit to cart" />
                <Button href={`/product/${kit.slug}`} variant="outline-light">What&apos;s inside</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Marquee className="border-y border-ink/10 bg-ivory py-4 font-serif text-2xl font-semibold text-blue-deep sm:text-3xl" items={["Birista", <span key="s" lang="hi" className="font-deva text-red">स्वाद</span>, "Ginger Garlic Paste", <span key="t" lang="hi" className="font-deva text-red">तड़का</span>, "Desi Cow Ghee", <span key="d" lang="hi" className="font-deva text-red">दम</span>, "Biryani Masala", <span key="g" lang="hi" className="font-deva text-red">घर का</span>, "Chai Patti", "Achaar"]} />

      {/* Why Famous Foods */}
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading center eyebrow="Why Famous Foods" title="Restaurant quality. Ghar ka dil." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Restaurant-grade quality", "Half our business supplies restaurants and caterers. You get the exact same batches."],
              ["Made fresh, not stocked for months", "Small batches, made and packed in Mira Road, dispatched within 24 hours."],
              [`Family recipes since ${siteConfig.since}`, "Blends perfected over years of feeding Mumbai's biggest dawats."],
              ["Honest pricing, wholesale roots", "We price like the wholesalers we are — no fancy-brand markups."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.07} className="h-full">
                <div className="h-full rounded-[12px] bg-white p-6 shadow-soft">
                  <span className="grid h-12 w-12 rotate-45 place-items-center rounded-[10px] bg-blue text-white"><span className="-rotate-45 font-serif text-xl font-bold">{i + 1}</span></span>
                  <h3 className="mt-6 text-xl font-bold text-blue-deep">{t}</h3>
                  <p className="mt-2 text-ink-soft">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Making-of */}
      <section aria-label="How we make it" className="bg-ink">
        <MakingOf />
      </section>

      {/* Veg vs Non-veg */}
      <section className="bg-sand/60 py-16 sm:py-24">
        <Container>
          <SectionHeading center hindi="मसाले" eyebrow="Ready-to-cook masalas" title="Veg or non-veg tonight?" sub="Eight blends in each range. One pack, one pan, four to five happy plates." />
          <VegSwitcher veg={productsInCategory("veg-masalas")} nonVeg={productsInCategory("non-veg-masalas")} />
        </Container>
      </section>

      {/* Stats */}
      <section className="bg-blue-deep py-14 text-white">
        <Container>
          <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {siteConfig.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-[2.5rem] font-extrabold leading-none sm:text-[3.5rem]"><Counter to={s.value} suffix={s.suffix} /></dd>
                <dd className="mt-2 text-sm font-semibold uppercase tracking-[0.15em] text-white/80">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Trusted by */}
      <section className="py-14">
        <Container><p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.25em] text-ink-soft">Trusted by restaurants, hotels & caterers</p></Container>
        <div className="group">
          <Marquee speed={50} className="font-serif text-2xl font-semibold text-ink/40 grayscale transition hover:text-blue-deep sm:text-3xl" items={clients.map((c) => c.name)} />
        </div>
        <p className="mt-6 text-center"><Link href="/wholesale#where" className="font-bold text-blue-deep hover:underline">See where our products go →</Link></p>
      </section>

      {/* Reviews */}
      <section className="bg-sand/60 py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Reviews" title="Kitchens across India, in their words." className="mb-0" />
            <div className="rounded-[12px] bg-white px-6 py-4 shadow-soft">
              <p className="font-serif text-3xl font-extrabold text-blue-deep">{siteConfig.aggregateRating.value}<span className="text-lg text-ink-soft">/5</span></p>
              <p className="text-sm text-ink-soft">from {siteConfig.aggregateRating.count.toLocaleString("en-IN")}+ reviews <span className="text-turmeric">★★★★★</span></p>
            </div>
          </div>
          <div className="mt-8"><Reviews /></div>
        </Container>
      </section>

      {/* Recipes */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading hindi="रसोई" eyebrow="Cook with us" title="Recipes that start with our packs." className="mb-0" />
            <Link href="/recipes" className="mb-2 font-bold text-blue-deep hover:underline">All recipes →</Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {["hyderabadi-chicken-dum-biryani", "paneer-butter-masala", "masala-chai"].map((s) => recipes.find((r) => r.slug === s)!).map((r, i) => <Reveal key={r.slug} delay={i * 0.08} className="h-full"><RecipeCard r={r} /></Reveal>)}
          </div>
        </Container>
      </section>

      {/* Wholesale CTA */}
      <section className="relative overflow-hidden bg-red-deep py-16 text-white sm:py-20">
        <div aria-hidden className="absolute -right-20 -top-20 opacity-10"><DiamondMark size={420} mono="white" /></div>
        <Container className="relative">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Wholesale & bulk</p>
            <h2 className="mt-3 text-[2rem] font-extrabold sm:text-[2.75rem]">Run a restaurant, hotel or store?</h2>
            <p className="mt-4 text-lg text-white/90">Get bulk prices, consistent quality and reliable supply — with GST invoices and free samples for your chef.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/wholesale#enquiry" variant="white" size="lg" magnetic>Get Wholesale Prices <ArrowRight size={20} /></Button>
              <Button href={waLink("Hi Famous Foods, I'd like wholesale prices for my business.")} external variant="outline-light" size="lg"><WhatsAppIcon /> Chat on WhatsApp</Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Instagram */}
      <section className="py-16">
        <Container>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="split-line text-2xl font-bold text-blue-deep sm:text-[2rem]">@famousfoods.in</h2>
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-blue-deep hover:underline"><InstagramIcon size={20} /> Follow</a>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {["/images/story/birista.svg", "/images/products/pure-desi-cow-ghee-use.svg", "/images/recipes/hyderabadi-chicken-dum-biryani.svg", "/images/story/whole-spices.svg", "/images/products/mango-pickle-use.svg", "/images/recipes/masala-chai.svg"].map((src, i) => (
              <a key={src} href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram post ${i + 1}`} className="group relative aspect-square overflow-hidden rounded-[10px]">
                <Image src={src} alt="" fill sizes="(max-width:640px) 33vw, 16vw" className="object-cover transition duration-500 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition group-hover:bg-ink/40 group-hover:opacity-100"><InstagramIcon size={28} /></span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ preview */}
      <section className="bg-sand/60 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="FAQs" title="Quick answers." sub="Shelf life, delivery, storage and bulk orders — the questions we hear most." className="mb-6" />
            <Link href="/faqs" className="font-bold text-blue-deep hover:underline">See all FAQs →</Link>
          </div>
          <Accordion items={homeFaqs} defaultOpen={0} />
        </Container>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      </section>

      {/* Newsletter */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[20px] bg-white p-8 text-center shadow-soft sm:p-14">
            <div aria-hidden className="absolute -left-16 -top-16 h-48 w-48 rotate-45 rounded-[24px] bg-blue/10" />
            <div aria-hidden className="absolute -bottom-16 -right-16 h-48 w-48 rotate-45 rounded-[24px] bg-red/10" />
            <p lang="hi" className="font-deva text-xl text-red">परिवार</p>
            <h2 className="mx-auto mt-1 max-w-2xl text-[1.75rem] font-bold text-blue-deep sm:text-[2.5rem]">Join the Famous Foods family.</h2>
            <p className="mx-auto mt-3 max-w-xl text-ink-soft">Get 10% off your first order + one recipe a week.</p>
            <div className="mx-auto mt-8 max-w-lg"><NewsletterForm /></div>
          </div>
        </Container>
      </section>
    </>
  );
}
