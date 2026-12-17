import Link from "next/link";
import { productsInCategory, products } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/site.config";
import { waLink } from "@/lib/whatsapp";
import { storeRating } from "@/lib/trust";
import { Container, SectionHeading } from "@/components/ui/brand";
import { Button } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { BoxIcon, ChefIcon, LeafIcon, SparkIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Hero } from "@/components/home/Hero";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { ProductCard } from "@/components/product/ProductCard";
import { Reviews, realReviews } from "@/components/home/Reviews";

const section = "py-12 sm:py-20";

export default function Home() {
  const bestsellers = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  const masalas = productsInCategory("non-veg-masalas").sort((a, b) => b.popularity - a.popularity);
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

      {/* 6. Ready-to-cook masalas */}
      <section className={`${section} bg-beige`} aria-labelledby="masala-h">
        <Container>
          <SectionHeading hindi="मसाले" title="Ready-to-cook masalas" sub={`${masalas.length} non-veg blends, 150g a pack, from ${formatINR(Math.min(...masalas.map((m) => m.variants[0].price)))}. One pack, one pan, four to five happy plates.`} />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {masalas.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} list="home_nonveg_masalas" />)}
          </div>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <Button href="/shop/non-veg-masalas" variant="outline" size="lg">See all {masalas.length} masalas</Button>
            <p className="max-w-md text-[15px] text-muted">Looking for veg masalas? We make 8–10 of them too. <a href={waLink("Hi Famous Foods, which veg masalas do you have?")} target="_blank" rel="noopener noreferrer" className="font-semibold text-second-text hover:underline">Ask us on WhatsApp</a>.</p>
          </div>
        </Container>
      </section>

      {/* 7. Why Famous Foods */}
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

      {/* 8. Customer reviews — real reviews only (hidden until data/reviews.json has non-sample entries) */}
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

      {/* 9. Wholesale strip */}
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
