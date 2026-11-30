import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/brand";
import { WishlistList } from "@/components/layout/Wishlist";
export const metadata: Metadata = { title: "Your Wishlist", robots: { index: false } };
export default function Page() {
  return (<><PageHero title="Your wishlist" outline="Saved" eyebrow="Saved for later" /><Container className="max-w-3xl pb-24"><div className="glass rounded-[24px] px-5"><WishlistList /></div></Container></>);
}
