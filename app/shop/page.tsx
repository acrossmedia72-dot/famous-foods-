import type { Metadata } from "next";
import { Suspense } from "react";
import { RecentlyViewed } from "@/components/product/ProductDetail";
import { categories, products } from "@/lib/catalog";
import { Container, PageHero } from "@/components/ui/brand";
import { ShopClient } from "@/components/product/ShopClient";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Shop Masalas, Birista, Ghee, Pickles & Chai Online",
  description: "Buy ginger garlic paste, golden birista, 16 ready-to-cook masalas, pickles, desi cow ghee and chai patti online. Freshly made in Mumbai, delivered across India.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageHero title="Our Products" outline="Products" eyebrow="Shop" count={`${products.length} items`} hindi="हमारे उत्पाद" intro="Freshly made in small batches in Mira Road — the same quality restaurants buy in bulk, now for your kitchen." />
      <Container className="pb-20"><Suspense><ShopClient products={products} categories={categories} /></Suspense><RecentlyViewed /></Container>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }])} />
    </>
  );
}
