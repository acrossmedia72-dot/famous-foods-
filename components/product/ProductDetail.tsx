"use client";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { productSlot } from "@/lib/mediaSlots";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { getCategory, getProduct } from "@/lib/catalog";
import { cx, formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { deliveryEstimate } from "@/lib/delivery";
import { useHydrated, useShop } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { track } from "@/lib/analytics";
import { saveLead } from "@/lib/forms";
import { waLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";
import { Badge, ComboPrice, Stars, TrustBadges, VegDot, savePct } from "@/components/ui/brand";
import { media } from "@/data/media";
import { ratingFor } from "@/lib/trust";
import { badgesFor } from "@/lib/badges";
import { ClockIcon, LeafIcon, PinIcon, ShareIcon, TruckIcon, UsersIcon, BoxIcon } from "@/components/ui/icons";
import { ProductCard, QtyStepper, SizePills, WishButton } from "./ProductCard";
import { ComboPicker } from "./ComboPicker";

function Gallery({ slug, name }: { slug: string; name: string }) {
  const [i, setI] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const slots = ([1, 2, 3, 4] as const).filter((n) => n !== 4 || !!media[productSlot(slug, 4)]);
  const labels = ["Pack", "In use", "Close-up", "Video"];
  const go = (n: number) => { setI(n); strip.current?.scrollTo({ left: n * strip.current.clientWidth, behavior: "smooth" }); };
  return (
    <div className="lg:sticky lg:top-[96px]">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-beige">
        <div ref={strip} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar">
          {slots.map((n) => (
            <div key={n} className="w-full shrink-0 snap-center">
              <MediaSlot id={productSlot(slug, n)} type={n === 4 ? "video" : "image"} ratio="1:1" priority={n === 1} label={`${name} – ${n === 1 ? "pack shot" : labels[n - 1].toLowerCase()}`} alt={n === 1 ? `${name} pack` : `${name} — ${labels[n - 1].toLowerCase()} photo`} sizes="(max-width:1024px) 100vw, 560px" />
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 lg:hidden">{slots.map((_, n) => <span key={n} className={cx("h-2 w-2 rounded-full", n === i ? "bg-primary" : "bg-ink/20")} />)}</div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2" role="tablist" aria-label="Product images">
        {slots.map((n, k) => (
          <button key={n} role="tab" onClick={() => go(k)} aria-label={`Show ${labels[n - 1].toLowerCase()} image`} aria-selected={k === i} className={cx("overflow-hidden rounded-xl border-2 bg-beige transition", k === i ? "border-primary" : "border-transparent opacity-80 hover:opacity-100")}>
            <MediaSlot id={productSlot(slug, n)} type={n === 4 ? "video" : "image"} ratio="1:1" compact alt="" sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  );
}

function DeliveryChecker() {
  const [pin, setPin] = useState("");
  const [res, setRes] = useState<ReturnType<typeof deliveryEstimate> | "bad" | null>(null);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem("ff-checkout") || "{}"); if (s.pincode) setPin(s.pincode); } catch {} }, []);
  const d = siteConfig.delivery;
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="flex items-center gap-2 text-sm font-semibold"><TruckIcon size={18} className="text-second-text" /> Check delivery date</p>
      <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); const r = deliveryEstimate(pin); setRes(r || "bad"); if (r) track("pincode_check", { pincode: pin, zone: r.zone, location: "product" }); }}>
        <label htmlFor="pin" className="sr-only">Pincode</label>
        <span className="relative flex-1"><PinIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" /><input id="pin" inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="Enter pincode" className="h-12 w-full rounded-full border border-line-2 bg-white pl-10 pr-4 focus:border-second focus:outline-none" /></span>
        <button className="btn btn-outline h-12 px-5 text-sm">Check</button>
      </form>
      <p className="mt-2 min-h-5 text-sm" aria-live="polite">
        {res === "bad" ? <span className="text-primary">Please enter a valid 6-digit pincode.</span> : res ? <>Delivers by <b>{res.text}</b> <span className="text-muted">({res.zone})</span></> : <span className="text-muted">{d.sameCity.label} {d.sameCity.minDays}–{d.sameCity.maxDays} days · Metros {d.metro.minDays}–{d.metro.maxDays} days · Rest of India {d.rest.minDays}–{d.rest.maxDays} days</span>}
      </p>
    </div>
  );
}

export function ProductDetail({ product: p, children }: { product: Product; children?: React.ReactNode }) {
  const router = useRouter();
  const first = p.variants.find((v) => v.inStock) || p.variants[0];
  const [size, setSize] = useState(first.size);
  const [qty, setQty] = useState(1);
  const v = p.variants.find((x) => x.size === size)!;
  const price = unitPrice(p, size);
  const add = useAddToCart();
  const viewed = useShop((s) => s.viewed);
  const hydrated = useHydrated();
  const imgRef = useRef<HTMLDivElement>(null);
  const mainBtn = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);
  const needsPicks = !!p.combo?.pick;
  useEffect(() => { if (hydrated) viewed(p.id); }, [hydrated, p.id, viewed]);
  useEffect(() => { track("view_item", { value: price?.price, items: [{ item_id: p.id, item_name: p.name, item_category: p.category, price: price?.price }] }); }, [p.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const el = mainBtn.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el); return () => io.disconnect();
  }, []);
  const save = price ? savePct(price.price, price.mrp) : 0;
  const rating = ratingFor(p);
  const share = `${p.name} from Famous Foods — ${p.tagline}. ${siteConfig.url}/product/${p.slug}`;

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div ref={imgRef}><Gallery slug={p.slug} name={p.name} /></div>
        <div>
          {children /* breadcrumb */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {p.category !== "combos" && <VegDot veg={p.isVeg} />}
            {badgesFor(p).filter((b) => !b.startsWith("Save")).map((b) => <Badge key={b} tone="blue">{b}</Badge>)}
            <span className="text-sm text-muted">{getCategory(p.category)?.name}</span>
          </div>
          <h1 className="mt-3 text-[clamp(28px,3.6vw,42px)]">{p.name}</h1>
          <p className="mt-2 text-lg text-muted">{p.tagline}</p>
          {rating && <a href="#reviews" className="mt-3 inline-block"><Stars rating={rating.rating} count={rating.count} size={16} /></a>}

          {!needsPicks && (
            <>
              {p.combo && price ? <ComboPrice className="mt-5" price={price.price} mrp={price.mrp} separately={price.separately} /> : (
              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="price text-[2rem] leading-none">{price && formatINR(price.price)}</span>
                {save > 0 && <><span className="text-lg text-muted line-through">MRP {formatINR(price!.mrp)}</span><span className="rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-white">{save}% off · you save {formatINR(price!.mrp - price!.price)}</span></>}
              </div>
              )}
              <p className="mt-1 text-sm text-muted">Inclusive of all taxes</p>
              <div className="mt-6"><p className="mb-2.5 text-sm font-semibold">Pack size{p.variants.length < 2 && <span className="font-normal text-muted">: {size}</span>}</p><SizePills product={p} size={size} setSize={(s) => { setSize(s); setQty(1); }} /></div>
              {v.lowStock && v.inStock && <p className="mt-3 text-sm font-semibold text-primary">Only a few left in {v.size} — order soon.</p>}
              <div ref={mainBtn} className="mt-6 grid grid-cols-2 items-center gap-3 sm:flex sm:flex-wrap">
                {v.inStock ? (
                  <>
                    <div className="col-span-2 sm:col-span-1"><QtyStepper qty={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={p.name} /></div>
                    <button onClick={() => add(p.id, size, qty, { from: imgRef.current })} className="btn btn-primary h-12 whitespace-nowrap px-5 sm:flex-none sm:px-7">Add to Cart</button>
                    <button onClick={() => { add(p.id, size, qty, { openDrawer: false }); track("begin_checkout", { value: (price?.price || 0) * qty }); router.push("/checkout"); }} className="btn btn-outline h-12 whitespace-nowrap px-5 sm:flex-none sm:px-7">Buy Now</button>
                  </>
                ) : (
                  <a href={waLink(`Hi Famous Foods, please notify me when ${p.name} (${v.size}) is back in stock.`)} target="_blank" rel="noopener noreferrer" style={{ gridColumn: "1 / -1" }} onClick={() => { track("notify_back_in_stock", { product_id: p.id, items: [{ item_id: p.id, item_variant: v.size }] }); track("whatsapp_click", { location: "product_notify" }); saveLead({ type: "back_in_stock", data: { product_id: p.id, product: p.name, size: v.size } }); }} className="btn btn-ghost h-12 px-6">Out of stock — Notify me on WhatsApp</a>
                )}
              </div>
              <TrustBadges className="mt-4" />
            </>
          )}
          {needsPicks && <div className="mt-6"><ComboPicker combo={p} /><TrustBadges className="mt-4" /></div>}

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <WishButton id={p.id} />
            <a href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost h-11 px-4 text-sm font-medium"><ShareIcon size={17} />Share on WhatsApp</a>
          </div>

          <div className="mt-6"><DeliveryChecker /></div>

          <ul className="mt-5 grid grid-cols-2 gap-3">
            {[[ClockIcon, "Shelf life", p.shelfLife], [BoxIcon, "Storage", p.storage.split(".")[0]], [UsersIcon, "Serves", p.serves], [LeafIcon, "Type", p.category === "combos" ? "Combo" : p.isVeg ? "Veg" : "Non-Veg range"]].map(([I, l, val]) => {
              const Icon = I as typeof ClockIcon;
              return <li key={l as string} className="flex gap-3 rounded-2xl bg-beige p-3"><Icon size={20} className="mt-0.5 shrink-0 text-second-text" /><div><p className="text-xs font-semibold text-muted">{l as string}</p><p className="text-sm leading-snug">{val as string}</p></div></li>;
            })}
          </ul>

          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {p.category !== "combos" && <Link href={`/wholesale?product=${encodeURIComponent(p.category)}#enquiry`} className="font-semibold text-second-text hover:underline">Buying 5kg+? Get wholesale price →</Link>}
            <Link href="/faqs" className="font-semibold text-second-text hover:underline">Questions? Read our FAQs →</Link>
          </p>
        </div>
      </div>

      {/* Mobile sticky add-to-cart */}
      {!needsPicks && v.inStock && (
        <div className={cx("fixed inset-x-0 bottom-0 z-[55] flex items-center gap-3 border-t border-line bg-white px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-transform duration-300 lg:hidden", sticky ? "translate-y-0" : "translate-y-full")} aria-hidden={!sticky}>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="text-sm"><span className="price">{price && formatINR(price.price)}</span>{save > 0 && <span className="ml-1.5 text-muted line-through">{formatINR(price!.mrp)}</span>} · {size}</p></div>
          <button tabIndex={sticky ? 0 : -1} onClick={() => add(p.id, size, qty, { from: imgRef.current })} className="btn btn-primary h-12 px-6">Add to Cart</button>
        </div>
      )}
    </>
  );
}

export function PerfectPair({ product }: { product: Product }) {
  const pair = product.pairsWith.map(getProduct).filter((x): x is Product => !!x && !x.combo?.pick).slice(0, 2);
  const add = useAddToCart();
  const ref = useRef<HTMLButtonElement>(null);
  if (!pair.length || product.combo?.pick) return null;
  const all = [product, ...pair].map((p) => ({ p, v: p.variants.find((x) => x.inStock) || p.variants[0] }));
  const total = all.reduce((s, x) => s + (unitPrice(x.p, x.v.size)?.price || 0), 0);
  return (
    <div className="card rounded-2xl p-5 sm:p-7">
      <h2 className="type-h3">Frequently bought together</h2>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {all.map(({ p, v }, i) => (
          <div key={p.id} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-beige text-lg font-semibold text-primary">+</span>}
            <Link href={`/product/${p.slug}`} className="flex items-center gap-3 rounded-xl border border-line bg-white p-2 pr-4 transition hover:border-primary">
              <span className="relative h-16 w-16 overflow-hidden rounded-xl"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="64px" /></span>
              <span><span className="block text-sm font-semibold">{p.name}</span><span className="text-sm"><span className="price">{formatINR(unitPrice(p, v.size)?.price || 0)}</span> <span className="text-muted">· {v.size}</span></span></span>
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <p className="text-lg font-semibold">Together: <span className="price text-xl">{formatINR(total)}</span></p>
        <button ref={ref} onClick={() => all.forEach(({ p, v }, i) => add(p.id, v.size, 1, { from: i === 0 ? ref.current : null, openDrawer: i === all.length - 1 }))} className="btn btn-primary h-12 px-6">Add all {all.length} to cart</button>
      </div>
    </div>
  );
}

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const hydrated = useHydrated();
  const recent = useShop((s) => s.recent);
  const list = hydrated ? recent.filter((id) => id !== exclude).map(getProduct).filter((x): x is Product => !!x).slice(0, 8) : [];
  if (!list.length) return null;
  return (
    <section className="mt-16" aria-labelledby="rv-h">
      <h2 id="rv-h" className="type-h3 mb-5">Recently viewed</h2>
      <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:px-0">
        {list.map((p) => <li key={p.id} className="w-[46vw] max-w-[230px] shrink-0 snap-start"><ProductCard product={p} list="recently_viewed" /></li>)}
      </ul>
    </section>
  );
}
