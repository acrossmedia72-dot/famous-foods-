import type { Metadata } from "next";
import { Suspense } from "react";
import { RecentlyViewed } from "@/components/product/ProductDetail";
import { notFound } from "next/navigation";
import { categories, getCategory, products } from "@/lib/catalog";
import { Container, PageHero } from "@/components/ui/brand";
import { ShopClient } from "@/components/product/ShopClient";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";

export function generateStaticParams() { return categories.map((c) => ({ category: c.id })); }

export async function generateMetadata(props: PageProps<"/shop/[category]">): Promise<Metadata> {
  const c = getCategory((await props.params).category);
  if (!c) return {};
  return { title: `${c.name} Online`, description: `${c.h1} — ${c.blurb.toLowerCase()}. Made fresh in small batches in Mira Road, Mumbai by Famous Foods. Pan-India delivery.`, alternates: { canonical: `/shop/${c.id}` } };
}

export default async function CategoryPage(props: PageProps<"/shop/[category]">) {
  const { category } = await props.params;
  const c = getCategory(category);
  if (!c) notFound();
  return (
    <>
      <PageHero title={c.h1} outline={c.short} eyebrow={c.name} count={`${products.filter((x) => x.category === c.id).length} items`} intro={c.blurb + ". Freshly made in small batches, dispatched within 24 hours."} />
      <Container className="pb-20"><Suspense><ShopClient products={products} categories={categories} active={c.id} /></Suspense><RecentlyViewed /></Container>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }, { name: c.name, path: `/shop/${c.id}` }])} />
    </>
  );
}
