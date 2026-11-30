"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/types";
import { getProduct } from "@/lib/catalog";
import { cx, formatINR } from "@/lib/format";
import { unitPrice } from "@/lib/pricing";
import { deliveryEstimate } from "@/lib/delivery";
import { useHydrated, useShop } from "@/lib/store";
import { useAddToCart } from "@/lib/useAddToCart";
import { track } from "@/lib/analytics";
import { waLink } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";
import { Badge, Stars, VegDot } from "@/components/ui/brand";
import { ClockIcon, LeafIcon, PinIcon, ShareIcon, UsersIcon, BoxIcon } from "@/components/ui/icons";
import { QtyStepper, SizePills, WishButton } from "./ProductCard";
import { ComboPicker } from "./ComboPicker";

function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const go = (n: number) => { setI(n); strip.current?.scrollTo({ left: n * strip.current.clientWidth, behavior: "smooth" }); };
  return (
    <div className="lg:sticky lg:top-[100px]">
      <div className="relative overflow-hidden rounded-[14px] bg-sand">
        <div ref={strip} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar lg:overflow-hidden">
          {images.map((src, n) => (
            <div key={src} className="relative aspect-square w-full shrink-0 snap-center overflow-hidden lg:cursor-zoom-in"
              onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }} onMouseLeave={() => setZoom(null)}>
              <Image src={src} alt={n === 0 ? `${name} pack` : `${name} — image ${n + 1}`} fill priority={n === 0} sizes="(max-width:1024px) 100vw, 50vw" className="object-cover transition-transform duration-200" style={zoom && n === i ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 lg:hidden">{images.map((_, n) => <span key={n} className={cx("h-2 w-2 rotate-45", n === i ? "bg-blue-deep" : "bg-ink/25")} />)}</div>
      </div>
      <div className="mt-3 hidden gap-2 lg:flex">
        {images.map((src, n) => (
          <button key={src} onClick={() => go(n)} aria-label={`Show image ${n + 1}`} aria-current={n === i} className={cx("relative h-20 w-20 overflow-hidden rounded-[10px] border-2 bg-sand", n === i ? "border-blue-deep" : "border-transparent")}><Image src={src} alt="" fill sizes="80px" className="object-cover" /></button>
        ))}
      </div>
    </div>
  );
}

function DeliveryChecker() {
  const [pin, setPin] = useState("");
  const [res, setRes] = useState<ReturnType<typeof deliveryEstimate> | "bad" | null>(null);
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem("ff-checkout") || "{}"); if (s.pincode) setPin(s.pincode); } catch {} }, []);
  return (
    <div className="rounded-[12px] border border-ink/10 bg-white p-4">
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const r = deliveryEstimate(pin); setRes(r || "bad"); }}>
        <label htmlFor="pin" className="sr-only">Pincode</label>
        <span className="relative flex-1"><PinIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft" /><input id="pin" inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="Enter pincode" className="h-11 w-full rounded-full border border-ink/15 pl-10 pr-4" /></span>
        <button className="h-11 rounded-full bg-ink px-5 text-sm font-bold text-white">Check</button>
      </form>
      <p className="mt-2 min-h-5 text-sm" aria-live="polite">
        {res === "bad" ? <span className="text-red">Please enter a valid 6-digit pincode.</span> : res ? <>Delivers by <b>{res.text}</b> <span className="text-ink-soft">({res.zone})</span></> : <span className="text-ink-soft">Dispatched within 24 hours.</span>}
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
  const images = [...p.images, `/images/categories/${p.category}.svg`];
  const share = `${p.name} from Famous Foods — ${p.tagline}. ${siteConfig.url}/product/${p.slug}`;

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div ref={imgRef}><Gallery images={images} name={p.name} /></div>
        <div>
          {children /* breadcrumb */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {p.category !== "combos" && <VegDot veg={p.isVeg} />}
            {p.badges.map((b) => <Badge key={b} tone={b === "Bestseller" ? "turmeric" : b === "New" ? "blue" : "red"}>{b}</Badge>)}
          </div>
          <h1 className="mt-3 text-[1.6rem] font-bold leading-tight text-blue-deep sm:text-[2.6rem]">{p.category === "combos" ? p.name : <>Buy {p.name} Online</>}</h1>
          <p className="mt-2 text-lg text-ink-soft">{p.tagline}</p>
          <a href="#reviews" className="mt-3 inline-block"><Stars rating={p.rating} count={p.reviewCount} size={16} /></a>

          {!needsPicks && (
            <>
              <p className="mt-5 text-3xl font-extrabold text-red">{price && formatINR(price.price)}{save > 0 && <><span className="ml-2 text-lg font-normal text-ink-soft line-through">MRP {formatINR(price!.mrp)}</span><span className="ml-2 align-middle"><Badge tone="red">Save {save}%</Badge></span></>}</p>
              <p className="text-sm text-ink-soft">Inclusive of all taxes</p>
              <div className="mt-5"><p className="mb-2 text-sm font-bold">Pack size</p><SizePills product={p} size={size} setSize={(s) => { setSize(s); setQty(1); }} /></div>
              {v.lowStock && v.inStock && <p className="mt-3 text-sm font-semibold text-red">Only a few left in {v.size} — order soon.</p>}
              <div ref={mainBtn} className="mt-6 flex flex-wrap items-center gap-3">
                {v.inStock ? (
                  <>
                    <QtyStepper qty={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={p.name} />
                    <button onClick={() => add(p.id, size, qty, { from: imgRef.current })} className="h-12 flex-1 rounded-full bg-red px-6 font-bold text-white transition hover:bg-red-deep sm:flex-none">Add to Cart</button>
                    <button onClick={() => { add(p.id, size, qty, { openDrawer: false }); track("begin_checkout", { value: (price?.price || 0) * qty }); router.push("/checkout"); }} className="h-12 flex-1 rounded-full bg-blue px-6 font-bold text-white transition hover:bg-blue-deep sm:flex-none">Buy Now</button>
                  </>
                ) : (
                  <a href={waLink(`Hi Famous Foods, please notify me when ${p.name} (${v.size}) is back in stock.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-bold text-white">Out of stock — Notify me on WhatsApp</a>
                )}
              </div>
            </>
          )}
          {needsPicks && <div className="mt-6"><ComboPicker combo={p} /></div>}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <WishButton id={p.id} className="border border-ink/10" />
            <a href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 text-sm font-bold"><ShareIcon size={18} /> Share on WhatsApp</a>
          </div>

          <div className="mt-6"><DeliveryChecker /></div>

          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[[ClockIcon, "Shelf life", p.shelfLife], [BoxIcon, "Storage", p.storage.split(".")[0]], [UsersIcon, "Serves", p.serves], [LeafIcon, "Type", p.category === "combos" ? "Combo" : p.isVeg ? "Veg" : "Non-Veg range"]].map(([I, l, val]) => {
              const Icon = I as typeof ClockIcon;
              return <li key={l as string} className="rounded-[12px] bg-sand/70 p-3 text-center"><Icon size={22} className="mx-auto text-blue-deep" /><p className="mt-1 text-xs font-bold uppercase tracking-wider text-ink-soft">{l as string}</p><p className="mt-0.5 text-sm font-semibold leading-snug">{val as string}</p></li>;
            })}
          </ul>

          {p.category !== "combos" && (
            <p className="mt-5 text-sm"><Link href={`/wholesale?product=${encodeURIComponent(p.category)}#enquiry`} className="font-bold text-red-deep hover:underline">Wholesale quantities (5kg+) → Get bulk price</Link></p>
          )}
        </div>
      </div>

      {/* Mobile sticky add-to-cart */}
      {!needsPicks && v.inStock && (
        <div className={cx("fixed inset-x-0 bottom-[56px] z-[53] flex items-center gap-3 border-t border-ink/10 bg-ivory/95 px-4 py-2.5 backdrop-blur transition-transform duration-300 lg:hidden", sticky ? "translate-y-0" : "translate-y-[200%]")} aria-hidden={!sticky}>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="text-sm font-bold text-red">{price && formatINR(price.price)} · {size}</p></div>
          <button tabIndex={sticky ? 0 : -1} onClick={() => add(p.id, size, qty, { from: imgRef.current })} className="h-11 rounded-full bg-red px-6 font-bold text-white">Add to Cart</button>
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
    <div className="rounded-[14px] bg-white p-5 shadow-soft sm:p-8">
      <h2 className="split-line text-2xl font-bold text-blue-deep">Perfect pair</h2>
      <p className="mt-3 text-ink-soft">Frequently bought together</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {all.map(({ p, v }, i) => (
          <div key={p.id} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="text-2xl font-bold text-turmeric">+</span>}
            <Link href={`/product/${p.slug}`} className="flex items-center gap-3 rounded-[12px] bg-sand/70 p-2 pr-4">
              <span className="relative h-16 w-16 overflow-hidden rounded-[8px]"><Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover" /></span>
              <span><span className="block text-sm font-semibold">{p.name}</span><span className="text-sm text-red">{formatINR(unitPrice(p, v.size)?.price || 0)} · {v.size}</span></span>
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <p className="text-xl font-extrabold">Together: <span className="text-red">{formatINR(total)}</span></p>
        <button ref={ref} onClick={() => all.forEach(({ p, v }, i) => add(p.id, v.size, 1, { from: i === 0 ? ref.current : null, openDrawer: i === all.length - 1 }))} className="h-12 rounded-full bg-red px-6 font-bold text-white hover:bg-red-deep">Add all {all.length} to cart</button>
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
      <h2 className="split-line mb-6 text-2xl font-bold text-blue-deep">Recently viewed</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {list.map((p) => (
          <Link key={p.id} href={`/product/${p.slug}`} className="w-36 shrink-0">
            <span className="relative block aspect-square overflow-hidden rounded-[10px] bg-sand"><Image src={p.images[0]} alt={p.name} fill sizes="144px" className="object-cover" /></span>
            <span className="mt-2 block text-sm font-semibold leading-tight">{p.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
