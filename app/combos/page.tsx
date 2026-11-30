import type { Metadata } from "next";
import Link from "next/link";
import { getProduct, productsInCategory } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { Container, PageHero, Badge, SectionHeading } from "@/components/ui/brand";
import { ComboPicker } from "@/components/product/ComboPicker";
import { AddAllButton } from "@/components/product/AddAll";
import { Reveal } from "@/components/ui/motion";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import { cx } from "@/lib/format";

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
      <PageHero title="Combos & Gift Hampers" outline="Combos" eyebrow="Save more" hindi="तोहफ़ा" intro="Kits that make dinner easy and hampers that make people smile." />
      <Container className="pb-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {combos.filter((c) => c.id !== byo.id).map((c, i) => {
            const price = unitPrice(c, c.variants[0].size)!;
            return (
              <Reveal key={c.id} delay={(i % 3) * 0.08} className={cx(i === 0 && "md:col-span-2 lg:row-span-2")}>
                <article className={cx("spotlight glass group flex h-full flex-col overflow-hidden rounded-[28px] p-2.5", i === 0 && "lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-2")}>
                  <Link href={`/product/${c.slug}`} data-cursor="view" className="relative block overflow-hidden rounded-[22px]"><MediaSlot id={productSlot(c.slug)} idAt="bottom" ratio={i === 0 ? "4:5" : "4:3"} label={`${c.name} box`} alt={`${c.name} box`} sizes="(max-width:768px) 100vw, 40vw" className="transition-transform duration-700 group-hover:scale-[1.04]" /></Link>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap gap-1.5">{c.badges.map((b) => <Badge key={b} tone={b.startsWith("Save") ? "red" : "turmeric"}>{b}</Badge>)}</div>
                    <h2 className={cx("mt-4 uppercase leading-[0.95] text-text", i === 0 ? "text-[clamp(30px,3.4vw,48px)]" : "text-2xl")}><Link href={`/product/${c.slug}`} className="hover:text-blue-glow">{c.name}</Link></h2>
                    <p className="mt-2 text-dim">{c.description}</p>
                    {c.combo?.fixed.length ? <ul className="diamond-bullet mt-3 space-y-1 text-sm">{c.combo.fixed.map((f) => <li key={f.id}>{getProduct(f.id)?.name} {f.size}</li>)}{c.combo.pick && <li>+ any {c.combo.pick.count} masalas of your choice</li>}</ul> : null}
                    <p className="mt-auto pt-5 text-3xl">{c.combo?.pick && <span className="mono-label mr-1 text-[10px] text-dim">from</span>}<span className="price">{formatINR(price.price)}</span> <span className="price text-sm text-dim line-through">{formatINR(price.mrp)}</span></p>
                    <div className="mt-4">
                      {c.combo?.pick ? <Link href={`/product/${c.slug}`} className="btn btn-red inline-flex h-12 items-center rounded-full px-6 font-semibold">Choose your masalas</Link>
                        : <AddAllButton items={[{ id: c.id, size: c.variants[0].size }]} label={c.gift ? "Add hamper to cart" : "Add kit to cart"} />}
                      {c.gift && <p className="mono-label mt-3 text-[10px] text-dim">Add a gift message and gift wrap at checkout.</p>}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
      <section id="build-your-own" className="relative py-16 sm:py-24">
        <Container>
          <SectionHeading n={1} eyebrow="Build your own" title="Build Your Own Masala Box" className="mb-4" />
          <p className="mb-10 max-w-2xl text-lg text-dim">Pick any 5 masalas — veg, non-veg or both — and 15% comes off automatically.</p>
          <ComboPicker combo={byo} />
        </Container>
      </section>
    </>
  );
}
