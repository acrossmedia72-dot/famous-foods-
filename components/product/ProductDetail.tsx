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
import { waLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";
import { Badge, Stars, VegDot } from "@/components/ui/brand";
import { ClockIcon, LeafIcon, PinIcon, PlusIcon, ShareIcon, UsersIcon, BoxIcon } from "@/components/ui/icons";
import { QtyStepper, SizePills, WishButton } from "./ProductCard";
import { ComboPicker } from "./ComboPicker";

function Gallery({ slug, name }: { slug: string; name: string }) {
  const [i, setI] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const slots = [1, 2, 3, 4] as const;
  const go = (n: number) => { setI(n); strip.current?.scrollTo({ left: n * strip.current.clientWidth, behavior: "smooth" }); };
  return (
    <div className="lg:sticky lg:top-[110px] lg:grid lg:grid-cols-[76px_1fr] lg:gap-3">
      <div className="hidden flex-col gap-2 lg:flex" role="tablist" aria-label="Product images">
        {slots.map((n, k) => (
          <button key={n} role="tab" onClick={() => go(k)} aria-label={`Show image ${k + 1}`} aria-selected={k === i} className={cx("relative overflow-hidden rounded-[12px] border transition duration-300", k === i ? "border-blue-glow/80 shadow-[0_0_18px_-4px_rgba(39,180,255,.8)]" : "border-line opacity-60 hover:opacity-100")}>
            <MediaSlot id={productSlot(slug, n)} type={n === 4 ? "video" : "image"} ratio="4:5" compact reveal={false} label={name} sizes="76px" />
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-[24px]">
        <div ref={strip} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar lg:overflow-hidden">
          {slots.map((n) => (
            <div key={n} className="w-full shrink-0 snap-center">
              <MediaSlot id={productSlot(slug, n)} type={n === 4 ? "video" : "image"} ratio="4:5" priority={n === 1} alt={n === 1 ? `${name} pack` : `${name} — image ${n}`} label={n === 1 ? "Pack shot" : n === 2 ? "In use / plated" : n === 3 ? "Close-up texture" : "10s video"} sizes="(max-width:1024px) 100vw, 45vw" />
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 lg:hidden">{slots.map((_, n) => <span key={n} className={cx("h-2 w-2 rotate-45 transition", n === i ? "bg-blue-glow shadow-[0_0_8px_var(--blue-glow)]" : "bg-white/25")} />)}</div>
        <span className="mono-label absolute right-3 top-3 rounded-full bg-bg/60 px-2.5 py-1 text-[10px] text-dim backdrop-blur">{String(i + 1).padStart(2, "0")} / 04</span>
      </div>
    </div>
  );
}

function DeliveryChecker() {
  const [pin, setPin] = useState("");
  const [res, setRes] = useState<ReturnType<typeof deliveryEstimate> | "bad" | null>(null);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem("ff-checkout") || "{}"); if (s.pincode) setPin(s.pincode); } catch {} }, []);
  return (
    <div className="glass rounded-[20px] p-4">
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const r = deliveryEstimate(pin); setRes(r || "bad"); }}>
        <label htmlFor="pin" className="sr-only">Pincode</label>
        <span className="relative flex-1"><PinIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dim" /><input id="pin" inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="Enter pincode" className="h-12 w-full rounded-full border border-line-2 bg-surface pl-10 pr-4 font-mono focus:border-blue focus:shadow-[0_0_0_3px_rgba(4,142,207,.25)] focus:outline-none" /></span>
        <button className="btn btn-ghost h-12 rounded-full px-5 text-sm font-semibold"><span className="btn-txt">Check</span></button>
      </form>
      <p className="mt-2 min-h-5 text-sm" aria-live="polite">
        {res === "bad" ? <span className="text-red-glow">Please enter a valid 6-digit pincode.</span> : res ? <>Delivers by <b>{res.text}</b> <span className="text-dim">({res.zone})</span></> : <span className="text-dim">Dispatched within 24 hours.</span>}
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
  const save = price && price.mrp > price.price ? Math.round(((price.mrp - price.price) / price.mrp) * 100) : 0;
  const share = `${p.name} from Famous Foods — ${p.tagline}. ${siteConfig.url}/product/${p.slug}`;

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div ref={imgRef}><Gallery slug={p.slug} name={p.name} /></div>
        <div className="glass-strong h-fit rounded-[28px] p-5 sm:p-8 lg:sticky lg:top-[110px]">
          {children /* breadcrumb */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {p.category !== "combos" && <VegDot veg={p.isVeg} />}
            {p.badges.map((b) => <Badge key={b} tone={b === "Bestseller" ? "turmeric" : b === "New" ? "blue" : "red"}>{b}</Badge>)}
          </div>
          <p className="mono-label mt-4 text-dim">SKU {v.sku} · {getCategory(p.category)?.name}</p>
          <h1 className="mt-2 text-[clamp(30px,4.2vw,54px)] uppercase leading-[0.95] text-text">{p.category === "combos" ? p.name : <>Buy {p.name} Online</>}</h1>
          <p className="mt-3 text-lg text-dim">{p.tagline}</p>
          <a href="#reviews" className="mt-3 inline-block"><Stars rating={p.rating} count={p.reviewCount} size={16} /></a>

          {!needsPicks && (
            <>
              <p className="mt-6 text-[2.6rem] leading-none text-text"><span className="price">{price && formatINR(price.price)}</span>{save > 0 && <><span className="price ml-3 text-base text-dim line-through">MRP {formatINR(price!.mrp)}</span><span className="ml-2 align-middle"><Badge tone="red">Save {save}%</Badge></span></>}</p>
              <p className="mono-label mt-2 text-dim">Inclusive of all taxes</p>
              <div className="mt-5"><p className="mono-label mb-2.5 text-dim">Pack size</p><SizePills product={p} size={size} setSize={(s) => { setSize(s); setQty(1); }} /></div>
              {v.lowStock && v.inStock && <p className="mt-3 text-sm font-semibold text-red-glow">Only a few left in {v.size} — order soon.</p>}
              <div ref={mainBtn} className="mt-6 flex flex-wrap items-center gap-3">
                {v.inStock ? (
                  <>
                    <QtyStepper qty={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={p.name} />
                    <button onClick={() => add(p.id, size, qty, { from: imgRef.current })} data-cursor="add" className="btn btn-red btn-plus inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 font-semibold sm:flex-none"><PlusIcon size={18} /> Add to Cart</button>
                    <button onClick={() => { add(p.id, size, qty, { openDrawer: false }); track("begin_checkout", { value: (price?.price || 0) * qty }); router.push("/checkout"); }} className="btn btn-blue h-12 flex-1 rounded-full px-6 font-semibold sm:flex-none">Buy Now</button>
                  </>
                ) : (
                  <a href={waLink(`Hi Famous Foods, please notify me when ${p.name} (${v.size}) is back in stock.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost inline-flex h-12 items-center rounded-full px-6 font-semibold">Out of stock — Notify me on WhatsApp</a>
                )}
              </div>
            </>
          )}
          {needsPicks && <div className="mt-6"><ComboPicker combo={p} /></div>}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <WishButton id={p.id} />
            <a href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium"><ShareIcon size={17} /><span className="btn-txt">Share on WhatsApp</span></a>
          </div>

          <div className="mt-6"><DeliveryChecker /></div>

          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[[ClockIcon, "Shelf life", p.shelfLife], [BoxIcon, "Storage", p.storage.split(".")[0]], [UsersIcon, "Serves", p.serves], [LeafIcon, "Type", p.category === "combos" ? "Combo" : p.isVeg ? "Veg" : "Non-Veg range"]].map(([I, l, val]) => {
              const Icon = I as typeof ClockIcon;
              return <li key={l as string} className="spotlight rounded-[16px] border border-line bg-surface p-3"><Icon size={20} className="text-blue-glow" /><p className="mono-label mt-2 text-[10px] text-dim">{l as string}</p><p className="mt-1 text-sm font-medium leading-snug">{val as string}</p></li>;
            })}
          </ul>

          {p.category !== "combos" && (
            <p className="mt-5 text-sm"><Link href={`/wholesale?product=${encodeURIComponent(p.category)}#enquiry`} className="mono-label text-red-glow hover:underline">Wholesale quantities (5kg+) → Get bulk price</Link></p>
          )}
        </div>
      </div>

      {/* Mobile sticky add-to-cart */}
      {!needsPicks && v.inStock && (
        <div className={cx("glass-strong fixed inset-x-3 bottom-[84px] z-[53] flex items-center gap-3 rounded-full py-2 pl-5 pr-2 transition-transform duration-500 lg:hidden", sticky ? "translate-y-0" : "translate-y-[250%]")} aria-hidden={!sticky}>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="price text-sm text-dim">{price && formatINR(price.price)} · {size}</p></div>
          <button tabIndex={sticky ? 0 : -1} onClick={() => add(p.id, size, qty, { from: imgRef.current })} className="btn btn-red h-12 rounded-full px-6 font-semibold">Add to Cart</button>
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
    <div className="spotlight glass rounded-[24px] p-5 sm:p-8">
      <p className="mono-label text-blue-glow">[ Perfect pair ]</p>
      <h2 className="mt-2 text-2xl uppercase text-text">Perfect pair</h2>
      <p className="mt-2 text-dim">Frequently bought together</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {all.map(({ p, v }, i) => (
          <div key={p.id} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full border border-blue-glow/40 bg-blue/15 font-mono text-blue-glow shadow-[0_0_14px_-4px_var(--blue-glow)]">+</span>}
            <Link href={`/product/${p.slug}`} className="flex items-center gap-3 rounded-[16px] border border-line bg-surface p-2 pr-4 transition hover:border-line-2">
              <span className="relative h-16 w-16 overflow-hidden rounded-[8px]"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="64px" /></span>
              <span><span className="block text-sm font-semibold">{p.name}</span><span className="price text-sm text-dim">{formatINR(unitPrice(p, v.size)?.price || 0)} · {v.size}</span></span>
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <p className="text-xl font-bold">Together: <span className="text-red-glow">{formatINR(total)}</span></p>
        <button ref={ref} onClick={() => all.forEach(({ p, v }, i) => add(p.id, v.size, 1, { from: i === 0 ? ref.current : null, openDrawer: i === all.length - 1 }))} className="btn btn-red h-12 rounded-full px-6 font-semibold">Add all {all.length} to cart</button>
      </div>
    </div>
  );
}

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const hydrated = useHydrated();
  const recent = useShop((s) => s.recent);
  const list = hydrated ? recent.filter((id) => id !== exclude).map(getProduct).filter((x): x is Product => !!x).slice(0, 6) : [];
  if (!list.length) return null;
  return (
    <section className="mt-16" aria-label="Recently viewed">
      <h2 className="mb-6 text-2xl font-semibold text-text">Recently viewed</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {list.map((p) => (
          <Link key={p.id} href={`/product/${p.slug}`} className="w-36 shrink-0">
            <span className="relative block aspect-square overflow-hidden rounded-[10px] bg-surface"><MediaSlot id={productSlot(p.slug)} fill compact reveal={false} label={p.name} sizes="144px" /></span>
            <span className="mt-2 block text-sm font-semibold leading-tight">{p.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
