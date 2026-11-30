import Link from "next/link";
import { categories } from "@/lib/catalog";
import { siteConfig } from "@/site.config";
import { DiamondMark, Logo } from "@/components/ui/brand";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/icons";
import { NewsletterForm } from "@/components/forms/Newsletter";

const pay = ["UPI", "GPay", "PhonePe", "Paytm", "Visa", "Mastercard", "RuPay"];

export function Footer() {
  const col = "text-sm text-ivory/75 hover:text-white";
  return (
    <footer className="relative mt-auto overflow-hidden bg-ink pb-24 pt-16 text-ivory lg:pb-8">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-40 opacity-[0.05]"><DiamondMark size={620} mono="white" /></div>
      <div className="relative mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.5fr] lg:px-8">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-ivory/75">A family spice shop in Mira Road, Mumbai — supplying restaurants since {siteConfig.since}, now delivering the same swaad to your home.</p>
          <div className="mt-5 flex gap-2">
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on Instagram" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-blue"><InstagramIcon size={20} /></a>
            <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on Facebook" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-blue"><FacebookIcon size={20} /></a>
            <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on YouTube" className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-blue"><YoutubeIcon size={20} /></a>
          </div>
        </div>
        <nav aria-label="Shop">
          <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-turmeric">Shop</h2>
          <ul className="space-y-2.5">{categories.map((c) => <li key={c.id}><Link className={col} href={`/shop/${c.id}`}>{c.short}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-turmeric">Company</h2>
          <ul className="space-y-2.5">{[["About", "/about"], ["Wholesale", "/wholesale"], ["Recipes", "/recipes"], ["FAQs", "/faqs"], ["Contact", "/contact"], ["Track order", "/track-order"]].map(([l, h]) => <li key={h}><Link className={col} href={h}>{l}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Policies">
          <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-turmeric">Policies</h2>
          <ul className="space-y-2.5">{[["Shipping Policy", "/shipping-policy"], ["Refund & Cancellation", "/refund-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"]].map(([l, h]) => <li key={h}><Link className={col} href={h}>{l}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-turmeric">Newsletter</h2>
          <p className="mb-4 font-serif text-xl">Get 10% off your first order</p>
          <NewsletterForm dark compact />
        </div>
      </div>
      <div className="relative mx-auto mt-14 max-w-[1280px] border-t border-white/10 px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 text-xs text-ivory/65 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>{siteConfig.address.full}</p>
            <p>FSSAI No. {siteConfig.fssai} · GSTIN {siteConfig.gstin}</p>
            <p>© {new Date().getFullYear()} Famous Foods. All rights reserved.</p>
          </div>
          <ul className="flex flex-wrap gap-1.5" aria-label="Accepted payment methods">
            {pay.map((p) => <li key={p} className="rounded-md bg-white/10 px-2.5 py-1 font-semibold text-ivory/85">{p}</li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
