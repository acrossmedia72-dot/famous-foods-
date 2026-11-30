import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/brand";
import { WishlistList } from "@/components/layout/Wishlist";
export const metadata: Metadata = { title: "Your Wishlist", robots: { index: false } };
export default function Page() {
  return (<><PageHero title="Your wishlist" eyebrow="Saved for later" /><Container className="max-w-3xl py-10"><div className="rounded-[16px] bg-white px-5 shadow-soft"><WishlistList /></div></Container></>);
}
