"use client";
import { useState } from "react";
import type { Recipe } from "@/lib/types";
import { cx } from "@/lib/format";
import { RecipeCard } from "@/components/home/RecipeCard";

export function RecipeHub({ recipes }: { recipes: Recipe[] }) {
  const [diet, setDiet] = useState<"all" | "veg" | "nonveg">("all");
  const [time, setTime] = useState<"all" | "30" | "60" | "more">("all");
  const list = recipes.filter((r) => (diet === "all" || (diet === "veg" ? r.isVeg : !r.isVeg)) && (time === "all" || (time === "30" ? r.time <= 30 : time === "60" ? r.time <= 60 : r.time > 60)));
  const chip = (on: boolean) => cx("h-10 rounded-full border px-4 text-sm font-semibold", on ? "border-primary bg-primary text-white" : "border-line-2 bg-white text-ink hover:border-primary");
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-6">
        <div role="group" aria-label="Diet" className="flex flex-wrap gap-2">{(["all", "veg", "nonveg"] as const).map((d) => <button key={d} aria-pressed={diet === d} onClick={() => setDiet(d)} className={chip(diet === d)}>{d === "all" ? "All" : d === "veg" ? "Veg" : "Non-Veg"}</button>)}</div>
        <div role="group" aria-label="Cooking time" className="flex flex-wrap gap-2">{([["all", "Any time"], ["30", "≤ 30 min"], ["60", "≤ 60 min"], ["more", "60+ min"]] as const).map(([k, l]) => <button key={k} aria-pressed={time === k} onClick={() => setTime(k)} className={chip(time === k)}>{l}</button>)}</div>
      </div>
      {list.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((r) => <RecipeCard key={r.slug} r={r} />)}</div> : <p className="rounded-2xl glass p-8 text-center">No recipes match — try another filter.</p>}
    </>
  );
}
