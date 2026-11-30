import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";
import recipesData from "@/data/recipes.json";
import clientsData from "@/data/clients.json";
import couponsData from "@/data/coupons.json";
import { siteConfig } from "@/site.config";
import type { Category, Client, Coupon, Product, Recipe } from "./types";

const all = productsData as unknown as Product[];
export const allProducts: Product[] = all;
/** Products visible on the site (festive hamper only when festive mode is on). */
export const products: Product[] = all.filter((p) => !p.festiveOnly || siteConfig.festiveMode);
export const categories = (categoriesData as Category[]);
export const recipes = recipesData as Recipe[];
export const clients = clientsData as Client[];
export const coupons = couponsData as Coupon[];

const byId = new Map(all.map((p) => [p.id, p]));
export const getProduct = (id: string) => byId.get(id);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const getRecipe = (slug: string) => recipes.find((r) => r.slug === slug);
export const productsInCategory = (id: string) => products.filter((p) => p.category === id);
export const recipesUsing = (productId: string) => recipes.filter((r) => r.products.some((x) => x.id === productId));
