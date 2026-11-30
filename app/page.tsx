import Link from "next/link";
import { categories, clients, getProduct, productsInCategory, products, recipes } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { minPrice, unitPrice } from "@/lib/pricing";
import { siteConfig } from "@/site.config";
import faqs from "@/data/faqs.json";
import { Container, Price, SectionHeading } from "@/components/ui/brand";
import { Accordion, Button, Reveal } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { FlipCounter, SectionLabel, SplitReveal, VelocityMarquee } from "@/components/fx/Text";
import { InstagramIcon, LeafIcon, LockIcon, ShieldIcon, SparkIcon, TruckIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Hero } from "@/components/home/Hero";
import { CategoryRail } from "@/components/home/CategoryRail";
import { Bestsellers } from "@/components/home/Bestsellers";
import { WhyStack } from "@/components/home/WhyStack";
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
  const cats = categories.filter((c) => c.id !== "combos").map((c) => ({ ...c, from: formatINR(Math.min(...productsInCategory(c.id).map(minPrice))) }));
  const featuredRecipes = ["hyderabadi-chicken-dum-biryani", "paneer-butter-masala", "masala-chai"].map((s) => recipes.find((r) => r.slug === s)!);
  return (
    <>
      <div data-tone="retail"><Hero /></div>

      {/* 2. Velocity marquee */}
      <section id="marquee" aria-label="Our products" className="relative border-y border-line py-6">
        <VelocityMarquee className="font-display text-[clamp(48px,9vw,128px)] font-bold uppercase leading-none tracking-[-0.04em]" items={["Ginger Garlic", "Birista", "Masala", "Achaar", "Desi Ghee", "Chai"]} />
      </section>

      {/* Trust strip */}
      <section aria-label="Our promises" className="relative z-[2] border-b border-line">
        <Container>
          <ul className="flex snap-x gap-3 overflow-x-auto py-5 no-scrollbar lg:justify-between">
            {[[LeafIcon, "No added preservatives*"], [SparkIcon, "Small-batch fresh"], [ShieldIcon, "Hygienically packed"], [TruckIcon, "Pan-India delivery"], [LockIcon, "Secure UPI & card payments"]].map(([I, t], i) => {
              const Icon = I as typeof LeafIcon;
              return <li key={i} className="mono-label flex shrink-0 snap-start items-center gap-2.5 text-[10.5px] text-dim"><Icon size={16} className="text-blue-glow" />{t as string}</li>;
            })}
          </ul>
        </Container>
      </section>

      {/* 3. Shop by category — pinned horizontal */}
      <div data-tone="retail"><CategoryRail items={cats} /></div>

      {/* 4. Bestsellers */}
      <section className="relative py-20 sm:py-28">
        <Container>
          <SectionHeading n={2} eyebrow="Bestsellers" title="What Mumbai's kitchens reorder most." />
          <Bestsellers products={products.filter((p) => p.category !== "combos")} />
        </Container>
      </section>

      {/* 5. Biryani Kit feature */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <p aria-hidden data-parallax="0.25" data-parallax-x className="outline-text pointer-events-none absolute left-[-5vw] top-1/2 -translate-y-1/2 select-none font-display text-[38vw] font-bold leading-none tracking-[-0.06em]">DUM</p>
        <Container>
          <SectionLabel n={3} label="The Biryani Kit" />
          <div className="grid items-center gap-5 lg:grid-cols-[1.6fr_1fr]">
            <Reveal className="overflow-hidden rounded-[28px] border border-line">
              <MediaSlot id="KIT-BIRYANI" ratio="21:9" label="Dum biryani pot with steam" className="max-lg:!aspect-[4/3]" sizes="(max-width:1024px) 100vw, 60vw" />
            </Reveal>
            <Reveal delay={0.1} className="spotlight glass-strong rounded-[28px] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p lang="hi" className="font-deva text-xl text-saffron/90">दम</p>
                <span className="mono-label rounded-full border border-red-glow/50 bg-red/25 px-3 py-1.5 text-[10px] shadow-[0_0_20px_-4px_rgba(255,74,61,.7)]">Save 15%</span>
              </div>
              <h2 className="mt-3 text-[clamp(34px,4vw,56px)] uppercase leading-[0.92]">The Biryani Kit</h2>
              <p className="mt-4 text-dim">Everything for a perfect dum biryani in one box: Biryani Masala + Birista + Ginger Garlic Paste + Desi Ghee. <b className="text-text">Save 15%.</b></p>
              <ol className="mt-5 space-y-2 border-t border-line pt-5">
                {kit.combo!.fixed.map((f, i) => (
                  <li key={f.id} className="flex items-baseline gap-3 text-sm"><span className="font-mono text-blue-glow">0{i + 1}</span><span className="flex-1">{getProduct(f.id)?.name}</span><span className="font-mono text-dim">{f.size}</span></li>
                ))}
              </ol>
              <p className="mt-6 text-4xl leading-none"><Price value={formatINR(kitPrice.price)} /> <Price value={formatINR(kitPrice.mrp)} strike className="text-base text-dim" /></p>
              <div className="mt-6 flex flex-wrap gap-3">
                <AddAllButton items={[{ id: kit.id, size: kit.variants[0].size }]} label="Add kit to cart" />
                <Button href={`/product/${kit.slug}`} variant="ghost">What&apos;s inside</Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 6. Why Famous Foods — sticky stacking cards */}
      <section className="relative py-20 sm:py-28">
        <Container>
          <SectionHeading n={4} eyebrow="Why Famous Foods" title="Restaurant quality. Ghar ka dil." center />
          <WhyStack items={[
            ["Restaurant-grade quality", "Half our business supplies restaurants and caterers. You get the exact same batches."],
            ["Made fresh, not stocked for months", "Small batches, made and packed in Mira Road, dispatched within 24 hours."],
            [`Family recipes since ${siteConfig.since}`, "Blends perfected over years of feeding Mumbai's biggest dawats."],
            ["Honest pricing, wholesale roots", "We price like the wholesalers we are — no fancy-brand markups."],
          ]} />
        </Container>
      </section>

      {/* 7. Making-of story */}
      <section aria-label="How we make it" className="relative">
        <MakingOf />
      </section>

      {/* 8. Veg / Non-Veg */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <p aria-hidden data-parallax="0.2" data-parallax-x className="outline-text pointer-events-none absolute left-0 top-[42%] select-none whitespace-nowrap font-display text-[24vw] font-bold leading-none tracking-[-0.05em]">MASALA</p>
        <Container>
          <SectionHeading n={6} center hindi="मसाले" eyebrow="Ready-to-cook masalas" title="Veg or non-veg tonight?" sub="Eight blends in each range. One pack, one pan, four to five happy plates." />
          <VegSwitcher veg={productsInCategory("veg-masalas")} nonVeg={productsInCategory("non-veg-masalas")} />
        </Container>
      </section>

      {/* 9. Stats */}
      <section className="relative overflow-hidden border-y border-line bg-elev/60 py-16 sm:py-20">
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[300px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/25 blur-[100px]" />
        <Container>
          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {siteConfig.stats.map((s, i) => (
              <div key={s.label} className="border-l border-line pl-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="mono-label text-dim">[ 0{i + 1} ]</dd>
                <dd className="mt-3 text-[clamp(34px,4.4vw,68px)] leading-none text-text"><FlipCounter value={s.value} suffix={s.suffix} /></dd>
                <dd className="mono-label mt-3 text-[10.5px] text-dim">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 10. Trusted by */}
      <section className="relative py-16" data-tone="wholesale">
        <Container><SectionLabel n={7} label="Trusted by restaurants, hotels & caterers" /></Container>
        <div className="marquee overflow-hidden">
          <div className="marquee-track items-center" style={{ ["--marquee-speed" as string]: "60s" }}>
            {[...clients, ...clients].map((c, i) => (
              <span key={i} className="flex items-center">
                <span className="outline-text px-6 font-display text-[clamp(32px,5vw,64px)] font-bold uppercase leading-none tracking-[-0.03em] transition-[color] duration-500 hover:text-red-glow [-webkit-text-stroke-color:rgba(244,239,230,.25)]">{c.name}</span>
                <span aria-hidden className="text-red-glow/70">◆</span>
              </span>
            ))}
          </div>
        </div>
        <p className="mt-8 text-center"><Link href="/wholesale#where" className="mono-label text-blue-glow hover:underline">See where our products go →</Link></p>
      </section>

      {/* 11. Reviews */}
      <section id="reviews" className="relative py-20 sm:py-28" data-tone="retail">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading n={8} eyebrow="Reviews" title="Kitchens across India, in their words." className="mb-0" />
            <div className="glass-strong rounded-[20px] px-6 py-4">
              <p className="font-mono text-4xl text-text">{siteConfig.aggregateRating.value}<span className="text-lg text-dim">/5</span></p>
              <p className="mono-label mt-1 text-[10px] text-dim">from {siteConfig.aggregateRating.count.toLocaleString("en-IN")}+ reviews <span className="text-saffron">★★★★★</span></p>
            </div>
          </div>
          <div className="mt-10"><Reviews /></div>
        </Container>
      </section>

      {/* 12. Recipes bento */}
      <section id="recipes" className="relative py-20 sm:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading n={9} hindi="रसोई" eyebrow="Cook with us" title="Recipes that start with our packs." className="mb-0" />
            <Link href="/recipes" className="mono-label mb-2 text-blue-glow hover:underline">All recipes →</Link>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-2 lg:grid-rows-2">
            <Reveal className="lg:row-span-2"><RecipeCard r={featuredRecipes[0]} large /></Reveal>
            <Reveal delay={0.08}><RecipeCard r={featuredRecipes[1]} /></Reveal>
            <Reveal delay={0.16}><RecipeCard r={featuredRecipes[2]} /></Reveal>
          </div>
        </Container>
      </section>

      {/* 13. Wholesale CTA */}
      <section className="relative overflow-hidden py-24 sm:py-32" data-tone="wholesale">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_50%,rgba(175,38,32,.45),transparent_70%)]" />
        <Container className="relative">
          <SectionLabel n={10} label="Wholesale & bulk" />
          <SplitReveal className="h-section max-w-5xl uppercase text-text">Bulk supply for kitchens that can&apos;t compromise on taste.</SplitReveal>
          <p className="mt-6 max-w-2xl text-lg text-dim"><span className="text-text">Run a restaurant, hotel or store?</span> Get bulk prices, consistent quality and reliable supply — with GST invoices and free samples for your chef.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/wholesale#enquiry" variant="red" size="lg" magnetic label="Get Wholesale Prices">Get Wholesale Prices</Button>
            <Button href={waLink("Hi Famous Foods, I'd like wholesale prices for my business.")} external variant="ghost" size="lg"><WhatsAppIcon /> Chat on WhatsApp</Button>
          </div>
        </Container>
      </section>

      {/* 14. Instagram */}
      <section id="insta" className="relative py-20" data-tone="retail">
        <Container>
          <div className="mb-8 flex items-center justify-between">
            <SectionLabel n={11} label="@famousfoods.in" className="mb-0 flex-1" />
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" data-magnetic className="mono-label ml-4 inline-flex items-center gap-2 text-blue-glow hover:underline"><InstagramIcon size={18} /> Follow</a>
          </div>
        </Container>
        <div className="marquee overflow-hidden">
          <div className="marquee-track gap-3 pr-3" style={{ ["--marquee-speed" as string]: "50s" }}>
            {[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((n, i) => (
              <a key={i} href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram post ${n}`} aria-hidden={i >= 6} tabIndex={i >= 6 ? -1 : undefined} className="block w-[44vw] max-w-[260px] shrink-0 overflow-hidden rounded-[20px] border border-line sm:w-[260px]">
                <MediaSlot id={`INSTA-0${n}`} ratio="1:1" label="Instagram post" sizes="260px" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ preview */}
      <section id="faq" className="relative py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading n={12} eyebrow="FAQs" title="Quick answers." sub="Shelf life, delivery, storage and bulk orders — the questions we hear most." className="mb-6" />
            <Link href="/faqs" className="mono-label text-blue-glow hover:underline">See all FAQs →</Link>
          </div>
          <Accordion items={homeFaqs} defaultOpen={0} />
        </Container>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      </section>

      {/* 16. Newsletter */}
      <section className="relative overflow-hidden py-24 sm:py-36">
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[60px] border border-blue-glow/15 shadow-[0_0_120px_-30px_rgba(39,180,255,.5)]" />
        <Container className="relative text-center">
          <p lang="hi" className="font-deva text-xl text-saffron/90">परिवार</p>
          <SplitReveal className="mx-auto mt-2 text-[clamp(52px,10vw,150px)] uppercase leading-[0.9] text-text">{"Join the "}<em className="font-accent text-grad pr-[0.05em] normal-case italic">family.</em></SplitReveal>
          <p className="mx-auto mt-6 max-w-xl text-dim sm:text-lg">Join the Famous Foods family. Get 10% off your first order + one recipe a week.</p>
          <div className="mx-auto mt-10 max-w-xl"><NewsletterForm /></div>
        </Container>
      </section>
    </>
  );
}
