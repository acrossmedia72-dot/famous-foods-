import Link from "next/link";
import { categories } from "@/lib/catalog";
import { siteConfig } from "@/site.config";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/brand";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon, YoutubeIcon } from "@/components/ui/icons";
import { NewsletterForm } from "@/components/forms/Newsletter";

const pay = ["UPI", "GPay", "PhonePe", "Paytm", "Visa", "Mastercard", "RuPay"];

export function Footer() {
  const link = "text-[15px] text-ink/85 hover:text-primary";
  const head = "mb-4 font-sans text-sm font-semibold tracking-normal text-ink";
  const social = "grid h-11 w-11 place-items-center rounded-full border border-line-2 bg-white text-ink transition hover:border-primary hover:text-primary";
  return (
    <footer className="mt-auto border-t border-line bg-beige pt-14 text-ink">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr]">
          <div>
            <Logo />
            <p className="mt-4 font-display text-lg text-primary">Making life easier in your kitchen.</p>
            <p className="mt-2 max-w-xs text-[15px] text-muted">A family spice shop in Mira Road, Mumbai — supplying restaurants since {siteConfig.since}, now delivering the same swaad to your home.</p>
            <div className="mt-5 flex gap-2">
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on Instagram" className={social}><InstagramIcon size={19} /></a>
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on Facebook" className={social}><FacebookIcon size={19} /></a>
              <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" aria-label="Famous Foods on YouTube" className={social}><YoutubeIcon size={19} /></a>
            </div>
          </div>
          <nav aria-label="Shop">
            <h2 className={head}>Shop</h2>
            <ul className="space-y-2.5">{categories.map((c) => <li key={c.id}><Link className={link} href={`/shop/${c.id}`}>{c.short}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Company">
            <h2 className={head}>Company</h2>
            <ul className="space-y-2.5">{[["About us", "/about"], ["Wholesale", "/wholesale"], ["Cook with us", "/recipes"], ["FAQs", "/faqs"], ["Contact", "/contact"], ["Track order", "/track-order"]].map(([l, h]) => <li key={h}><Link className={link} href={h}>{l}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Policies">
            <h2 className={head}>Policies</h2>
            <ul className="space-y-2.5">{[["Shipping Policy", "/shipping-policy"], ["Refund & Cancellation", "/refund-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"]].map(([l, h]) => <li key={h}><Link className={link} href={h}>{l}</Link></li>)}</ul>
          </nav>
          <div>
            <h2 className={head}>Get 10% off your first order</h2>
            <NewsletterForm compact />
            <ul className="mt-6 space-y-2.5 text-[15px]">
              <li><a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex items-center gap-2 hover:text-primary"><PhoneIcon size={17} className="text-second-text" />{siteConfig.phone}</a></li>
              <li><a href={waLink("Hi Famous Foods!")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary"><WhatsAppIcon size={17} className="text-second-text" />WhatsApp us</a></li>
              <li><a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 break-all hover:text-primary"><MailIcon size={17} className="text-second-text" />{siteConfig.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-5 border-t border-line-2 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1 text-sm text-muted">
            <p className="flex items-start gap-1.5"><PinIcon size={16} className="mt-0.5 shrink-0 text-second-text" />{siteConfig.address.full}</p>
            <p>FSSAI Lic. No. {siteConfig.fssai} · GSTIN {siteConfig.gstin}</p>
            <p>© {new Date().getFullYear()} Famous Foods. All rights reserved.</p>
          </div>
          <ul className="flex flex-wrap gap-1.5" aria-label="Accepted payment methods">
            {pay.map((p) => <li key={p} className="rounded-md border border-line-2 bg-white px-2.5 py-1 text-xs font-semibold text-ink">{p}</li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
