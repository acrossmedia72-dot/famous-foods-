import Link from "next/link";
import { getProduct, productsInCategory, products } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { siteConfig } from "@/site.config";
import { waLink } from "@/lib/whatsapp";
import { storeRating } from "@/lib/trust";
import { ComboPrice, Container, SectionHeading, TrustBadges } from "@/components/ui/brand";
import { Button } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { BoxIcon, ChefIcon, LeafIcon, SparkIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Hero } from "@/components/home/Hero";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { ProductCard } from "@/components/product/ProductCard";
import { VegSwitcher } from "@/components/home/VegSwitcher";
import { Reviews, realReviews } from "@/components/home/Reviews";
import { AddAllButton } from "@/components/product/AddAll";

const section = "py-12 sm:py-20";

export default function Home() {
  const kit = getProduct("the-biryani-kit")!;
  const kitPrice = unitPrice(kit, kit.variants[0].size)!;
  const bestsellers = products.filter((p) => p.category !== "combos").sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  return (
    <>
      {/* 3. Hero */}
      <Hero />

      {/* 4. Shop by category */}
      <section className={`${section} border-t border-line`} aria-labelledby="cat-h">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
            <h2 id="cat-h" className="h-section">Shop by category</h2>
            <Link href="/shop" className="text-[15px] font-semibold text-second-text hover:underline">See all products →</Link>
          </div>
          <CategoryTiles />
        </Container>
      </section>

      {/* 5. Bestsellers */}
      <section id="bestsellers" className={`${section} scroll-mt-24 bg-beige`} aria-labelledby="best-h">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
            <div><p className="eyebrow">Most loved</p><h2 id="best-h" className="h-section mt-1">Bestsellers</h2></div>
            <Link href="/shop" className="text-[15px] font-semibold text-second-text hover:underline">View all products →</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 2} />)}
          </div>
          <div className="mt-10 text-center"><Button href="/shop" variant="outline" size="lg">View all products</Button></div>
        </Container>
      </section>

      {/* 6. Combo spotlight */}
      <section className={section} aria-labelledby="kit-h">
        <Container>
          <div className="grid overflow-hidden rounded-[20px] border border-line bg-beige md:grid-cols-2">
            <div className="relative min-h-[260px]">
              <MediaSlot id="KIT-BIRYANI" fill label="Biryani Kit – contents" alt="The Biryani Kit: biryani masala, birista, ginger garlic paste and desi ghee" sizes="(max-width:768px) 100vw, 600px" />
            </div>
            <div className="p-6 sm:p-10">
              <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">Save {formatINR(kitPrice.separately - kitPrice.price)}</span>
              <h2 id="kit-h" className="h-section mt-3">The Biryani Kit</h2>
              <p className="mt-2 text-muted">Everything for a perfect dum biryani in one box.</p>
              <ul className="mt-5 space-y-2.5">
                {kit.combo!.fixed.map((f) => (
                  <li key={f.id} className="flex items-center justify-between gap-3 border-b border-line-2/70 pb-2.5 text-[15px]">
                    <span className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-primary" />{getProduct(f.id)?.name}</span>
                    <span className="text-muted">{f.size}</span>
                  </li>
                ))}
              </ul>
              <ComboPrice className="mt-6" price={kitPrice.price} mrp={kitPrice.mrp} separately={kitPrice.separately} />
              <div className="mt-5 flex flex-wrap gap-3">
                <AddAllButton items={[{ id: kit.id, size: kit.variants[0].size }]} label="Add Kit to Cart" />
                <Button href={`/product/${kit.slug}`} variant="ghost">What&apos;s inside</Button>
              </div>
              <TrustBadges compact className="mt-5" />
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Ready-to-cook masalas */}
      <section className={`${section} bg-beige`} aria-labelledby="masala-h">
        <Container>
          <SectionHeading hindi="मसाले" title="Ready-to-cook masalas" sub={`${productsInCategory("veg-masalas").length} veg and ${productsInCategory("non-veg-masalas").length} non-veg blends, 150g a pack, from ${formatINR(Math.min(...productsInCategory("non-veg-masalas").map((m) => m.variants[0].price)))}. One pack, one pan, four to five happy plates.`} />
          <VegSwitcher veg={productsInCategory("veg-masalas")} nonVeg={productsInCategory("non-veg-masalas")} />
        </Container>
      </section>

      {/* 8. Why Famous Foods */}
      <section className={section} aria-labelledby="why-h">
        <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Why Famous Foods</p>
            <h2 id="why-h" className="h-section mt-1">Restaurant quality, made at home</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                [ChefIcon, "Restaurant-grade quality", "The same batches we supply to restaurants and caterers."],
                [SparkIcon, "Fresh small batches", "Made in Mira Road and dispatched within 24 hours."],
                [LeafIcon, `Family recipes since ${siteConfig.since}`, "Blends perfected over years of Mumbai dawats."],
                [BoxIcon, "Honest prices", "Wholesale roots — no fancy-brand markups."],
              ].map(([I, t, d]) => {
                const Icon = I as typeof ChefIcon;
                return (
                  <li key={t as string} className="flex gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-beige text-primary"><Icon size={21} /></span>
                    <div><h3 className="font-sans text-base font-semibold tracking-normal text-ink">{t as string}</h3><p className="mt-1 text-[15px] text-muted">{d as string}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="overflow-hidden rounded-[20px] border border-line">
            <MediaSlot id="HOME-KITCHEN" ratio="4:3" label="Kitchen / process photo" alt="Masalas being prepared in small batches in the Famous Foods kitchen" sizes="(max-width:768px) 100vw, 560px" />
          </div>
        </Container>
      </section>

      {/* 9. Customer reviews — real reviews only (hidden until data/reviews.json has non-sample entries) */}
      {realReviews.length > 0 && (
        <section className={`${section} bg-beige`} aria-labelledby="rev-h">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
              <h2 id="rev-h" className="h-section">What customers say</h2>
              {storeRating() && <p className="text-lg"><span className="price">{storeRating()!.value}/5</span> <span className="text-muted">from {storeRating()!.count.toLocaleString("en-IN")}+ reviews</span></p>}
            </div>
            <Reviews />
          </Container>
        </section>
      )}

      {/* 10. Wholesale strip */}
      <section className="bg-primary py-10 text-white sm:py-12" aria-labelledby="ws-h">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="ws-h" className="text-[clamp(24px,3vw,34px)] text-white">Restaurant, caterer or shop?</h2>
            <p className="mt-1 text-white/90">Get bulk prices with GST invoices.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={waLink("Hi Famous Foods, I'd like wholesale prices for my business.")} external variant="white" size="lg"><WhatsAppIcon size={20} /> WhatsApp Us</Button>
            <Button href="/wholesale#enquiry" variant="outline-light" size="lg">Wholesale Enquiry</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
