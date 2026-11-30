import Link from "next/link";
import { categories } from "@/lib/catalog";
import { siteConfig } from "@/site.config";
import { DiamondMark, Logo } from "@/components/ui/brand";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/icons";
import { NewsletterForm } from "@/components/forms/Newsletter";

const pay = ["UPI", "GPay", "PhonePe", "Paytm", "Visa", "Mastercard", "RuPay"];

export function Footer() {
  const col = "text-sm text-dim transition-colors hover:text-blue-glow";
  const head = "mono-label mb-5 text-text";
  const social = "glass grid h-12 w-12 place-items-center rounded-full transition hover:border-blue-glow/60 hover:text-blue-glow hover:shadow-[0_0_24px_-6px_var(--blue-glow)]";
  return (
    <footer className="relative z-[2] mt-auto overflow-hidden border-t border-line bg-elev pb-28 pt-20 text-text lg:pb-10">
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -right-40 opacity-[0.06]"><DiamondMark size={640} mono="white" /></div>
      <div aria-hidden className="absolute -left-40 top-0 h-[360px] w-[360px] rounded-full bg-blue/20 blur-[120px]" />
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <p aria-hidden className="outline-text select-none font-display text-[19vw] font-bold uppercase leading-[0.8] tracking-[-0.05em] lg:text-[15vw]">Famous</p>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.5fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm text-dim">A family spice shop in Mira Road, Mumbai — supplying restaurants since {siteConfig.since}, now delivering the same swaad to your home.</p>
            <div className="mt-6 flex gap-2">
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on Instagram" data-magnetic className={social}><InstagramIcon size={19} /></a>
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on Facebook" data-magnetic className={social}><FacebookIcon size={19} /></a>
              <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on YouTube" data-magnetic className={social}><YoutubeIcon size={19} /></a>
            </div>
          </div>
          <nav aria-label="Shop">
            <h2 className={head}>[ Shop ]</h2>
            <ul className="space-y-3">{categories.map((c) => <li key={c.id}><Link className={col} href={`/shop/${c.id}`}>{c.short}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Company">
            <h2 className={head}>[ Company ]</h2>
            <ul className="space-y-3">{[["About", "/about"], ["Wholesale", "/wholesale"], ["Recipes", "/recipes"], ["FAQs", "/faqs"], ["Contact", "/contact"], ["Track order", "/track-order"]].map(([l, h]) => <li key={h}><Link className={col} href={h}>{l}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Policies">
            <h2 className={head}>[ Policies ]</h2>
            <ul className="space-y-3">{[["Shipping Policy", "/shipping-policy"], ["Refund & Cancellation", "/refund-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"]].map(([l, h]) => <li key={h}><Link className={col} href={h}>{l}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className={head}>[ Newsletter ]</h2>
            <p className="mb-4 font-display text-xl uppercase leading-tight">Get 10% off your first order</p>
            <NewsletterForm dark compact />
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-5 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="mono-label space-y-1.5 text-[10px] leading-relaxed text-dim">
            <p>{siteConfig.address.full}</p>
            <p>FSSAI No. {siteConfig.fssai} · GSTIN {siteConfig.gstin}</p>
            <p>© {new Date().getFullYear()} Famous Foods. All rights reserved.</p>
          </div>
          <ul className="flex flex-wrap gap-1.5" aria-label="Accepted payment methods">
            {pay.map((p) => <li key={p} className="mono-label rounded-full border border-line bg-surface px-3 py-1.5 text-[10px] text-text/85">{p}</li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
