import { cx } from "@/lib/format";

/** The two interlocking diamond "F" marks. Replace with the real logo SVG when available. */
export function DiamondMark({ size = 40, mono, className }: { size?: number; mono?: "white" | "ink"; className?: string }) {
  const b = mono === "white" ? "#fff" : mono === "ink" ? "#14181F" : "#048ECF";
  const r = mono === "white" ? "rgba(255,255,255,.75)" : mono === "ink" ? "#4a4f57" : "#AF2620";
  const t = mono === "white" ? "#14181F" : "#fff";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden>
      <rect x="20" y="20" width="42" height="42" rx="4" transform="rotate(45 41 41)" fill={b} />
      <rect x="38" y="38" width="42" height="42" rx="4" transform="rotate(45 59 59)" fill={r} />
      <text x="41" y="50" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill={t} textAnchor="middle">F</text>
      <text x="59" y="68" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill={t} textAnchor="middle">F</text>
    </svg>
  );
}

export function Logo({ light, className, compactOnMobile }: { light?: boolean; className?: string; compactOnMobile?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <DiamondMark size={44} />
      <span className={cx("flex-col leading-none", compactOnMobile ? "hidden sm:flex" : "flex")}>
        <span className={cx("font-serif text-[1.45rem] font-extrabold tracking-tight", light ? "text-white" : "text-blue-deep")}>
          Famous <span className={light ? "text-white" : "text-red"}>Foods</span>
        </span>
        <span className={cx("mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em]", light ? "text-white/70" : "text-ink-soft")}>Wholesaler &amp; Retailer</span>
      </span>
    </span>
  );
}

export function VegDot({ veg, size = 16, className }: { veg: boolean; size?: number; className?: string }) {
  const c = veg ? "var(--veg-green)" : "var(--brand-red-deep)";
  return (
    <span role="img" aria-label={veg ? "Vegetarian range" : "Non-vegetarian range"} title={veg ? "Veg" : "Non-Veg"} className={cx("inline-grid shrink-0 place-items-center border-2 bg-white", className)} style={{ width: size, height: size, borderColor: c, borderRadius: 3 }}>
      {veg ? <span style={{ width: size * 0.45, height: size * 0.45, background: c, borderRadius: 999 }} /> : <span style={{ width: 0, height: 0, borderLeft: `${size * 0.26}px solid transparent`, borderRight: `${size * 0.26}px solid transparent`, borderBottom: `${size * 0.42}px solid ${c}` }} />}
    </span>
  );
}

export function Stars({ rating, count, size = 14, className }: { rating: number; count?: number; size?: number; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1 text-sm", className)}>
      <span className="relative inline-block leading-none" aria-label={`${rating} out of 5 stars`} role="img" style={{ fontSize: size }}>
        <span className="text-ink/15">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-turmeric" style={{ width: `${(rating / 5) * 100}%` }}>★★★★★</span>
      </span>
      <span className="font-semibold">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-ink-soft">({count})</span>}
    </span>
  );
}

export function SectionHeading({ eyebrow, hindi, title, sub, center, light, as: Tag = "h2", className }: { eyebrow?: string; hindi?: string; title: React.ReactNode; sub?: React.ReactNode; center?: boolean; light?: boolean; as?: "h1" | "h2"; className?: string }) {
  return (
    <div className={cx("mb-10 max-w-3xl", center && "mx-auto text-center", className)}>
      {hindi && <p lang="hi" className={cx("font-deva mb-1 text-xl", light ? "text-turmeric" : "text-red")}>{hindi}</p>}
      {eyebrow && <p className={cx("mb-2 text-xs font-bold uppercase tracking-[0.2em]", light ? "text-white/75" : "text-blue-deep")}>{eyebrow}</p>}
      <Tag className={cx("split-line text-[1.75rem] font-bold sm:text-[2.5rem]", center && "center", light ? "text-white" : "text-blue-deep")}>{title}</Tag>
      {sub && <p className={cx("mt-4 text-base sm:text-lg", light ? "text-white/80" : "text-ink-soft")}>{sub}</p>}
    </div>
  );
}

export function DiamondTick({ size = 96, color = "#048ECF" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="mx-auto">
      <rect x="18" y="18" width="64" height="64" rx="8" transform="rotate(45 50 50)" fill={color} style={{ transformOrigin: "50% 50%", animation: "cart-bounce .6s ease" }} />
      <path d="M33 51 45 62 68 39" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="60" strokeDashoffset="60" style={{ animation: "dash .6s .3s ease forwards" }} />
      <style>{`@keyframes dash{to{stroke-dashoffset:0}}`}</style>
    </svg>
  );
}

export function Badge({ children, tone = "red" }: { children: React.ReactNode; tone?: "red" | "turmeric" | "blue" | "ink" }) {
  const c = { red: "bg-red text-white", turmeric: "bg-turmeric text-ink", blue: "bg-blue-deep text-white", ink: "bg-ink text-white" }[tone];
  return <span className={cx("inline-block rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide", c)}>{children}</span>;
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function PageHero({ title, intro, hindi, eyebrow, children }: { title: string; intro?: string; hindi?: string; eyebrow?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-ink/5 bg-ivory pb-10 pt-10 sm:pt-14">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rotate-45 rounded-[28px] border border-blue/15" />
      <div aria-hidden className="pointer-events-none absolute -right-8 top-16 h-40 w-40 rotate-45 rounded-[18px] border border-red/15" />
      <Container>
        <SectionHeading as="h1" eyebrow={eyebrow} hindi={hindi} title={title} sub={intro} className="mb-0" />
        {children}
      </Container>
    </section>
  );
}
