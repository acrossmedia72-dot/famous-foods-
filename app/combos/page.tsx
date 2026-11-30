import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProduct, productsInCategory } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { Container, PageHero, Badge } from "@/components/ui/brand";
import { ComboPicker } from "@/components/product/ComboPicker";
import { AddAllButton } from "@/components/product/AddAll";
import { Reveal } from "@/components/ui/motion";

export const metadata: Metadata = {
  title: "Spice Combos, Biryani Kit & Gift Hampers",
  description: "The Biryani Kit, Curry Night Box, Build Your Own Masala Box (15% off) and Chai & Achaar gift hampers from Famous Foods, Mumbai.",
  alternates: { canonical: "/combos" },
};

export default function CombosPage() {
  const combos = productsInCategory("combos");
  const byo = getProduct("build-your-own-masala-box")!;
  return (
    <>
      <PageHero title="Combos & Gift Hampers" eyebrow="Save more" hindi="तोहफ़ा" intro="Kits that make dinner easy and hampers that make people smile." />
      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {combos.filter((c) => c.id !== byo.id).map((c, i) => {
            const price = unitPrice(c, c.variants[0].size)!;
            return (
              <Reveal key={c.id} delay={(i % 2) * 0.08}>
                <article className="group grid h-full overflow-hidden rounded-[16px] bg-white shadow-soft sm:grid-cols-[1fr_1.1fr]">
                  <Link href={`/product/${c.slug}`} className="relative aspect-square bg-sand sm:aspect-auto"><Image src={c.images[0]} alt={`${c.name} box`} fill sizes="(max-width:768px) 100vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" /></Link>
                  <div className="flex flex-col p-6">
                    <div className="flex flex-wrap gap-1.5">{c.badges.map((b) => <Badge key={b} tone={b.startsWith("Save") ? "red" : "turmeric"}>{b}</Badge>)}</div>
                    <h2 className="mt-3 text-2xl font-bold text-blue-deep"><Link href={`/product/${c.slug}`}>{c.name}</Link></h2>
                    <p className="mt-2 text-ink-soft">{c.description}</p>
                    {c.combo?.fixed.length ? <ul className="diamond-bullet mt-3 space-y-1 text-sm">{c.combo.fixed.map((f) => <li key={f.id}>{getProduct(f.id)?.name} {f.size}</li>)}{c.combo.pick && <li>+ any {c.combo.pick.count} masalas of your choice</li>}</ul> : null}
                    <p className="mt-auto pt-4 text-2xl font-extrabold text-red">{c.combo?.pick && <span className="text-sm font-semibold text-ink-soft">from </span>}{formatINR(price.price)} <span className="text-base font-normal text-ink-soft line-through">{formatINR(price.mrp)}</span></p>
                    <div className="mt-4">
                      {c.combo?.pick ? <Link href={`/product/${c.slug}`} className="inline-flex h-12 items-center rounded-full bg-red px-6 font-bold text-white hover:bg-red-deep">Choose your masalas</Link>
                        : <AddAllButton items={[{ id: c.id, size: c.variants[0].size }]} label={c.gift ? "Add hamper to cart" : "Add kit to cart"} />}
                      {c.gift && <p className="mt-2 text-xs text-ink-soft">Add a gift message and gift wrap at checkout.</p>}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
      <section id="build-your-own" className="bg-sand/60 py-16">
        <Container>
          <h2 className="split-line text-[1.75rem] font-bold text-blue-deep sm:text-[2.5rem]">Build Your Own Masala Box</h2>
          <p className="mb-8 mt-4 max-w-2xl text-lg text-ink-soft">Pick any 5 masalas — veg, non-veg or both — and 15% comes off automatically.</p>
          <ComboPicker combo={byo} />
        </Container>
      </section>
    </>
  );
}
