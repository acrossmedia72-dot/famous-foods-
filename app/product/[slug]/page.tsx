import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getProduct, products, recipesUsing } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import reviews from "@/data/reviews.json";
import { siteConfig } from "@/site.config";
import { Container, Stars } from "@/components/ui/brand";
import { ratingFor } from "@/lib/trust";
import { Accordion } from "@/components/ui/motion";
import { ProductDetail, PerfectPair, RecentlyViewed } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/product/ProductCard";
import { RecipeCard } from "@/components/home/RecipeCard";
import { JsonLd, abs, breadcrumbLd } from "@/components/JsonLd";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { media } from "@/data/media";
import { productSlot } from "@/lib/mediaSlots";

export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

export async function generateMetadata(props: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = getProduct((await props.params).slug);
  if (!p) return {};
  const cat = getCategory(p.category);
  const title = p.category === "combos" ? p.name : `${p.name} Online`;
  return {
    title, description: `${p.tagline}. ${p.description.slice(0, 120)}… From ${formatINR(Math.min(...p.variants.map((v) => unitPrice(p, v.size)?.price || 0)))}. ${cat?.name} by Famous Foods, Mumbai.`,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: `${p.name} | Famous Foods`, description: p.tagline, type: "website" },
  };
}

export default async function ProductPage(props: PageProps<"/product/[slug]">) {
  const { slug } = await props.params;
  const p = getProduct(slug);
  if (!p || (p.festiveOnly && !siteConfig.festiveMode)) notFound();
  const cat = getCategory(p.category)!;
  const goesWith = p.pairsWith.map(getProduct).filter((x): x is NonNullable<typeof x> => !!x && x.id !== p.id && (!x.festiveOnly || siteConfig.festiveMode)).slice(0, 6);
  const related = products.filter((x) => x.id !== p.id && x.category === p.category && !p.pairsWith.includes(x.id) && (!x.festiveOnly || siteConfig.festiveMode)).sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const recipe = recipesUsing(p.id)[0];
  const prodReviews = reviews.filter((r) => r.productId === p.id && !r.sample); // real reviews only
  const rating = ratingFor(p);
  // Rating bars only from REAL reviews (never calculated from sample numbers).
  const dist = prodReviews.length ? [5, 4, 3, 2, 1].map((st) => ({ s: st, pct: Math.round((prodReviews.filter((r) => r.rating === st).length / prodReviews.length) * 100) })) : [];
  const crumbs = [{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: cat.short, path: `/shop/${cat.id}` }, { name: p.name, path: `/product/${p.slug}` }];

  const productLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, image: [1, 2, 3].map((n) => media[productSlot(p.slug, n as 1 | 2 | 3)]).filter((v): v is string => typeof v === "string" && !!v).map(abs).concat(abs("/images/logo-mark.svg")).slice(0, 3), sku: p.variants[0].sku, brand: { "@type": "Brand", name: "Famous Foods" }, category: cat.name,
    ...(rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: rating.rating, reviewCount: rating.count } } : {}),
    offers: p.variants.map((v) => ({ "@type": "Offer", sku: v.sku, name: `${p.name} ${v.size}`, price: unitPrice(p, v.size)?.price, priceCurrency: "INR", availability: v.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", url: abs(`/product/${p.slug}`), seller: { "@type": "Organization", name: "Famous Foods" } })),
  };

  return (
    <Container className="pb-20 pt-6 sm:pt-10">
      <ProductDetail product={p}>
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            {crumbs.map((c, i) => <li key={c.path} className="flex items-center gap-1.5">{i > 0 && <span aria-hidden>/</span>}{i < crumbs.length - 1 ? <Link href={c.path} className="hover:text-primary hover:underline">{c.name}</Link> : <span aria-current="page" className="text-text">{c.name}</span>}</li>)}
          </ol>
        </nav>
      </ProductDetail>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Accordion defaultOpen={0} items={[
          { q: "Description", a: <p>{p.description}</p> },
          { q: "How to use", a: <ol className="list-decimal space-y-1.5 pl-5">{p.howToUse.map((s) => <li key={s}>{s}</li>)}</ol> },
          { q: "Shelf life", a: <p>{p.shelfLife}. Best before date is printed on every pack.</p> },
          { q: "Ingredients", a: <p>{p.ingredients}</p> },
          { q: "Storage", a: <p>{p.storage}</p> },
          { q: "Nutritional info", a: <p>{p.nutrition}</p> },
          { q: "Shipping & returns", a: <p>Dispatched within 24 hours. Free delivery above ₹{siteConfig.freeShippingThreshold}. Food items can&apos;t be returned once opened; damaged or wrong items are replaced if reported within 48 hours with a photo. <Link href="/refund-policy" className="font-semibold text-text underline">Read the policy</Link>.</p> },
        ]} />
        <PerfectPair product={p} />
      </div>

      {goesWith.length > 0 && (
        <section className="mt-16" aria-labelledby="gww-h">
          <h2 id="gww-h" className="h-section mb-8">Goes well with</h2>
          <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:px-0">
            {goesWith.map((r) => <li key={r.id} className="w-[46vw] max-w-[240px] shrink-0 snap-start"><ProductCard product={r} list="goes_well_with" /></li>)}
          </ul>
        </section>
      )}

      {recipe && (
        <section className="mt-16">
          <h2 className="h-section mb-8">Cook with {p.name.replace(/\s*\(.*\)/, "")}</h2>
          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div className="max-w-md"><RecipeCard r={recipe} /></div>
            <div className="hidden overflow-hidden rounded-2xl border border-line md:block"><MediaSlot id={productSlot(p.slug, 2)} ratio="4:3" label={`${p.name} – in use`} alt={`${p.name} in use`} sizes="50vw" /></div>
          </div>
        </section>
      )}

      <section id="reviews" className="mt-16 scroll-mt-28">
        <h2 className="h-section mb-8">{rating ? "Ratings & reviews" : "Reviews"}</h2>
        <div className={rating ? "grid gap-8 md:grid-cols-[280px_1fr]" : ""}>
          {rating && (
            <div className="card rounded-2xl p-6">
              <p className="font-display text-5xl text-primary">{rating.rating.toFixed(1)}</p>
              <Stars rating={rating.rating} size={18} />
              <p className="mt-1 text-sm text-muted">{rating.count} rating{rating.count === 1 ? "" : "s"}</p>
              {dist.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {dist.map((d) => <li key={d.s} className="flex items-center gap-2 text-sm"><span className="w-7 text-muted">{d.s}★</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-beige"><span className="block h-full rounded-full bg-primary" style={{ width: `${d.pct}%` }} /></span><span className="w-9 text-right text-muted">{d.pct}%</span></li>)}
                </ul>
              )}
            </div>
          )}
          <div className="space-y-4">
            {prodReviews.length ? prodReviews.map((r, i) => (
              <figure key={i} className="card rounded-2xl p-5">
                <Stars rating={r.rating} />
                <blockquote className="mt-3 font-display text-lg leading-snug">“{r.quote}”</blockquote>
                <figcaption className="mt-3 text-sm text-muted"><b className="text-ink">{r.name}</b>, {r.city} · Verified buyer</figcaption>
              </figure>
            )) : <p className="card rounded-2xl p-6 text-muted">Bought this? Send us a photo and your review on WhatsApp — we&apos;ll add it here.</p>}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="h-section mb-8">You may also like</h2>
          <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
            {related.map((r) => <div key={r.id} className="w-[68vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none"><ProductCard product={r} list="related" /></div>)}
          </div>
        </section>
      )}

      <RecentlyViewed exclude={p.id} />
      <JsonLd data={[productLd, breadcrumbLd(crumbs)]} />
    </Container>
  );
}
