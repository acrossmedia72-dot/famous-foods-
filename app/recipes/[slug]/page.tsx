import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getRecipe, recipes } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { Container, VegDot } from "@/components/ui/brand";
import { ChefIcon, ClockIcon, UsersIcon } from "@/components/ui/icons";
import { AddAllButton } from "@/components/product/AddAll";
import { PrintButton } from "@/components/recipes/PrintButton";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { recipeSlot } from "@/lib/mediaSlots";
import { SectionLabel } from "@/components/fx/Text";
import { JsonLd, abs, breadcrumbLd } from "@/components/JsonLd";

export function generateStaticParams() { return recipes.map((r) => ({ slug: r.slug })); }
export async function generateMetadata(props: PageProps<"/recipes/[slug]">): Promise<Metadata> {
  const r = getRecipe((await props.params).slug);
  return r ? { title: `${r.title} Recipe`, description: `${r.intro} Ready in ${r.time} minutes, serves ${r.serves}.`, alternates: { canonical: `/recipes/${r.slug}` } } : {};
}

export default async function RecipePage(props: PageProps<"/recipes/[slug]">) {
  const r = getRecipe((await props.params).slug);
  if (!r) notFound();
  const used = r.products.map((x) => ({ ...x, p: getProduct(x.id)! }));
  const ld = { "@context": "https://schema.org", "@type": "Recipe", name: r.title, description: r.intro, image: abs(r.image), recipeYield: `${r.serves} servings`, totalTime: `PT${r.time}M`, recipeCategory: "Main course", recipeCuisine: "Indian", suitableForDiet: r.isVeg ? "https://schema.org/VegetarianDiet" : undefined, recipeIngredient: r.ingredients, recipeInstructions: r.steps.map((s) => ({ "@type": "HowToStep", text: s })), author: { "@type": "Organization", name: "Famous Foods" } };
  return (
    <Container className="pb-24 pt-32 sm:pt-36">
      <nav aria-label="Breadcrumb" className="no-print mono-label text-dim"><Link href="/recipes" className="hover:text-blue-glow">← All recipes</Link></nav>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="overflow-hidden rounded-[28px] border border-line"><MediaSlot id={recipeSlot(r.slug)} ratio="4:3" priority label={r.title} alt={r.title} sizes="(max-width:1024px) 100vw, 55vw" /></div>
        <div>
          <p className="mono-label flex items-center gap-2 text-dim"><VegDot veg={r.isVeg} size={13} />{r.isVeg ? "Veg" : "Non-Veg"}</p>
          <h1 className="mt-3 text-[clamp(36px,5vw,72px)] uppercase leading-[0.92] text-text">{r.title}</h1>
          <p className="mt-3 text-lg text-dim">{r.intro}</p>
          <ul className="mono-label mt-6 flex flex-wrap gap-4 text-text"><li className="flex items-center gap-1.5"><ClockIcon size={18} />{r.time} min</li><li className="flex items-center gap-1.5"><ChefIcon size={18} />{r.difficulty}</li><li className="flex items-center gap-1.5"><UsersIcon size={18} />Serves {r.serves}</li></ul>
          <div className="glass-strong mt-7 rounded-[24px] p-5 sm:p-6">
            <h2 className="mono-label font-sans text-dim">Products used</h2>
            <ul className="mt-3 space-y-2">{used.map((u) => <li key={u.id} className="flex items-center justify-between gap-2 text-sm"><Link href={`/product/${u.p.slug}`} className="font-semibold hover:text-text">{u.p.name} · {u.size}</Link><span className="price text-dim">{formatINR(u.p.variants.find((v) => v.size === u.size)?.price || 0)}</span></li>)}</ul>
            <div className="no-print mt-4 flex flex-wrap gap-2"><AddAllButton items={r.products} /><PrintButton /></div>
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <section><SectionLabel n={1} label="Ingredients" /><h2 className="mb-6 type-h3 uppercase text-text">Ingredients</h2><ul className="diamond-bullet space-y-2">{r.ingredients.map((i) => <li key={i}>{i}</li>)}</ul></section>
        <section><SectionLabel n={2} label="Method" /><h2 className="mb-6 type-h3 uppercase text-text">Method</h2><ol className="space-y-5">{r.steps.map((s, i) => <li key={i} className="flex gap-4"><span className="btn btn-red grid h-9 w-9 shrink-0 rotate-45 place-items-center rounded-[8px] font-semibold"><span className="-rotate-45">{i + 1}</span></span><p className="pt-1">{s}</p></li>)}</ol></section>
      </div>
      <JsonLd data={[ld, breadcrumbLd([{ name: "Home", path: "/" }, { name: "Recipes", path: "/recipes" }, { name: r.title, path: `/recipes/${r.slug}` }])]} />
    </Container>
  );
}
