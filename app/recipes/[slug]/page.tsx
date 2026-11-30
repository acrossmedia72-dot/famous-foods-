import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getRecipe, recipes } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { Container, VegDot } from "@/components/ui/brand";
import { ChefIcon, ClockIcon, UsersIcon } from "@/components/ui/icons";
import { AddAllButton } from "@/components/product/AddAll";
import { PrintButton } from "@/components/recipes/PrintButton";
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
    <Container className="py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="no-print text-sm text-ink-soft"><Link href="/recipes" className="hover:underline">← All recipes</Link></nav>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]"><Image src={r.image} alt={r.title} fill priority sizes="(max-width:1024px) 100vw, 55vw" className="object-cover" /><div className="steam" aria-hidden><span style={{ left: "42%" }} /><span style={{ left: "52%" }} /><span style={{ left: "60%" }} /></div></div>
        <div>
          <p className="flex items-center gap-2 text-sm font-bold"><VegDot veg={r.isVeg} />{r.isVeg ? "Veg" : "Non-Veg"}</p>
          <h1 className="mt-2 text-[2rem] font-extrabold text-blue-deep sm:text-[2.75rem]">{r.title}</h1>
          <p className="mt-3 text-lg text-ink-soft">{r.intro}</p>
          <ul className="mt-5 flex flex-wrap gap-4 text-sm font-semibold"><li className="flex items-center gap-1.5"><ClockIcon size={18} />{r.time} min</li><li className="flex items-center gap-1.5"><ChefIcon size={18} />{r.difficulty}</li><li className="flex items-center gap-1.5"><UsersIcon size={18} />Serves {r.serves}</li></ul>
          <div className="mt-6 rounded-[14px] bg-white p-5 shadow-soft">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Products used</h2>
            <ul className="mt-3 space-y-2">{used.map((u) => <li key={u.id} className="flex items-center justify-between gap-2 text-sm"><Link href={`/product/${u.p.slug}`} className="font-semibold hover:text-blue-deep">{u.p.name} · {u.size}</Link><span className="text-red">{formatINR(u.p.variants.find((v) => v.size === u.size)?.price || 0)}</span></li>)}</ul>
            <div className="no-print mt-4 flex flex-wrap gap-2"><AddAllButton items={r.products} /><PrintButton /></div>
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <section><h2 className="split-line mb-5 text-2xl font-bold text-blue-deep">Ingredients</h2><ul className="diamond-bullet space-y-2">{r.ingredients.map((i) => <li key={i}>{i}</li>)}</ul></section>
        <section><h2 className="split-line mb-5 text-2xl font-bold text-blue-deep">Method</h2><ol className="space-y-5">{r.steps.map((s, i) => <li key={i} className="flex gap-4"><span className="grid h-9 w-9 shrink-0 rotate-45 place-items-center rounded-[8px] bg-red font-bold text-white"><span className="-rotate-45">{i + 1}</span></span><p className="pt-1">{s}</p></li>)}</ol></section>
      </div>
      <JsonLd data={[ld, breadcrumbLd([{ name: "Home", path: "/" }, { name: "Recipes", path: "/recipes" }, { name: r.title, path: `/recipes/${r.slug}` }])]} />
    </Container>
  );
}
