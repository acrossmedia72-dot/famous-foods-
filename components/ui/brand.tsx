import { cx } from "@/lib/format";
import { siteConfig } from "@/site.config";
import { LockIcon, ShieldIcon, TruckIcon } from "@/components/ui/icons";

/** The two interlocking diamond "F" marks. Replace with the original logo SVG when available. */
export function DiamondMark({ size = 40, mono, className }: { size?: number; mono?: "white" | "ink"; className?: string }) {
  const b = mono === "white" ? "#fff" : "#048ECF";
  const r = mono === "white" ? "rgba(255,255,255,.7)" : "#AF2620";
  const t = mono === "white" ? "#AF2620" : "#fff";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden>
      <rect x="20" y="20" width="42" height="42" rx="4" transform="rotate(45 41 41)" fill={b} />
      <rect x="38" y="38" width="42" height="42" rx="4" transform="rotate(45 59 59)" fill={r} />
      <text x="41" y="50" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill={t} textAnchor="middle">F</text>
      <text x="59" y="68" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill={t} textAnchor="middle">F</text>
    </svg>
  );
}

export function Logo({ className, compactOnMobile, light }: { light?: boolean; className?: string; compactOnMobile?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <DiamondMark size={40} mono={light ? "white" : undefined} />
      <span className={cx("flex-col leading-none", compactOnMobile ? "hidden sm:flex" : "flex")}>
        <span className={cx("font-display text-[1.3rem] font-semibold tracking-[-0.01em]", light ? "text-white" : "text-primary")}>Famous Foods</span>
        <span className={cx("mt-1 text-[0.66rem] font-medium tracking-[0.08em]", light ? "text-white/80" : "text-muted")}>Wholesaler &amp; Retailer</span>
      </span>
    </span>
  );
}

/** FSSAI veg / non-veg mark (regulatory colours). */
export function VegDot({ veg, size = 16, className }: { veg: boolean; size?: number; className?: string }) {
  const c = veg ? "var(--veg)" : "#7E1A16";
  return (
    <span role="img" aria-label={veg ? "Vegetarian range" : "Non-vegetarian range"} title={veg ? "Veg" : "Non-Veg"} className={cx("inline-grid shrink-0 place-items-center border-[1.5px] bg-white", className)} style={{ width: size, height: size, borderColor: c, borderRadius: 3 }}>
      {veg ? <span style={{ width: size * 0.46, height: size * 0.46, background: c, borderRadius: 999 }} /> : <span style={{ width: 0, height: 0, borderLeft: `${size * 0.26}px solid transparent`, borderRight: `${size * 0.26}px solid transparent`, borderBottom: `${size * 0.42}px solid ${c}` }} />}
    </span>
  );
}

export function Stars({ rating, count, size = 14, className }: { rating: number; count?: number; size?: number; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1 text-sm", className)}>
      <span className="relative inline-block leading-none" aria-label={`${rating} out of 5 stars`} role="img" style={{ fontSize: size }}>
        <span className="text-[#E3D6C2]">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-primary" style={{ width: `${(rating / 5) * 100}%` }}>★★★★★</span>
      </span>
      <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-muted">({count})</span>}
    </span>
  );
}

/** Section heading: small eyebrow, serif title, optional sub. No numbering. */
export function SectionHeading({ eyebrow, hindi, title, sub, center, as: Tag = "h2", className, size = "section" }: { eyebrow?: string; hindi?: string; title: React.ReactNode; sub?: React.ReactNode; center?: boolean; light?: boolean; as?: "h1" | "h2"; className?: string; n?: number | string; size?: "section" | "md" }) {
  return (
    <div className={cx("mb-8 sm:mb-10", center ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {hindi && <p lang="hi" className="font-deva mb-1 text-lg text-second-text">{hindi}</p>}
      {eyebrow && !hindi && <p className="eyebrow mb-2">{eyebrow}</p>}
      <Tag className={size === "section" ? "h-section" : "type-h3"}>{title}</Tag>
      {sub && <p className={cx("mt-3 text-base text-muted sm:text-lg", center && "mx-auto")}>{sub}</p>}
    </div>
  );
}

export function DiamondTick({ size = 88, color = "#AF2620" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="mx-auto">
      <circle cx="50" cy="50" r="44" fill="#F3EBDD" />
      <path d="M31 51 44 63 69 37" stroke={color} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "draw .5s .15s ease forwards" }} />
    </svg>
  );
}

export function Badge({ children, tone = "red" }: { children: React.ReactNode; tone?: "red" | "turmeric" | "blue" | "ink" }) {
  const c = { red: "bg-primary text-white", turmeric: "bg-second-text text-white", blue: "bg-second-text text-white", ink: "bg-ink text-white" }[tone];
  return <span className={cx("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none", c)}>{children}</span>;
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("relative mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)}>{children}</div>;
}

/** Page header for inner pages: cream band, eyebrow, serif title, intro. */
export function PageHero({ title, intro, hindi, eyebrow, children, count }: { title: string; intro?: string; hindi?: string; eyebrow?: string; children?: React.ReactNode; outline?: string; count?: string }) {
  return (
    <section className="border-b border-line bg-beige/60 py-10 sm:py-14">
      <Container>
        {hindi ? <p lang="hi" className="font-deva text-lg text-second-text">{hindi}</p> : eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-2 text-[clamp(32px,4.4vw,52px)]">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{intro}</p>}
        {count && <p className="mt-2 text-sm text-muted">{count}</p>}
        {children}
      </Container>
    </section>
  );
}

/** Price with ₹ — always in the primary colour. */
export function Price({ value, className, strike }: { value: string; className?: string; strike?: boolean }) {
  return <span className={cx(strike ? "font-normal text-muted line-through" : "price", className)}>{value}</span>;
}

/** Trust row shown near every buy button. */
export function TrustBadges({ className, compact }: { className?: string; compact?: boolean }) {
  const items = [
    { Icon: ShieldIcon, label: "FSSAI licensed" },
    { Icon: LockIcon, label: "Secure UPI & card payments" },
    { Icon: TruckIcon, label: "Dispatch within 24 hours" },
  ];
  return (
    <ul className={cx("flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-muted", className)} aria-label="Why it's safe to buy">
      {items.map(({ Icon, label }) => (
        <li key={label} className="inline-flex items-center gap-1.5"><Icon size={compact ? 15 : 17} className="text-second-text" />{label}</li>
      ))}
      {!compact && siteConfig.fssai && !siteConfig.fssai.startsWith("[") && <li className="sr-only">FSSAI No. {siteConfig.fssai}</li>}
    </ul>
  );
}

/** % saving between MRP and price. */
export function savePct(price: number, mrp: number) { return mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0; }

/** Combo price: price, real MRP crossed out, % off (vs MRP) and the saving vs buying the items separately. */
export function ComboPrice({ price, mrp, separately, from, className }: { price: number; mrp: number; separately: number; from?: boolean; className?: string }) {
  const fmt = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
  const off = savePct(price, mrp);
  return (
    <div className={cx("space-y-1", className)}>
      <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        {from && <span className="text-sm text-muted">from</span>}
        <span className="price text-3xl leading-none">{fmt(price)}</span>
        {mrp > price && <span className="text-muted line-through">MRP {fmt(mrp)}</span>}
        {off > 0 && <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-white">{off}% off</span>}
      </p>
      {separately > price && <p className="text-sm font-semibold text-veg">Save {fmt(separately - price)} vs buying separately</p>}
    </div>
  );
}
