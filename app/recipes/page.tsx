import type { Metadata } from "next";
import { recipes } from "@/lib/catalog";
import { Container, PageHero } from "@/components/ui/brand";
import { RecipeHub } from "@/components/recipes/RecipeHub";

export const metadata: Metadata = { title: "Recipes — Biryani, Curries & Chai with Famous Foods", description: "Easy recipes for Hyderabadi chicken dum biryani, paneer butter masala, masala chai and more — with one-click 'add all products' to cart.", alternates: { canonical: "/recipes" } };

export default function RecipesPage() {
  return (
    <>
      <PageHero title="Cook with us" outline="Recipes" eyebrow="Recipes" count={`${recipes.length} recipes`} hindi="रसोई" intro="Restaurant-style dishes at home, built around our packs. Every recipe has a one-tap “Add all to cart”." />
      <Container className="pb-24"><RecipeHub recipes={recipes} /></Container>
    </>
  );
}
