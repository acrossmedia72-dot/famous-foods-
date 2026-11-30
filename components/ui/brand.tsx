import { cx } from "@/lib/format";
import { SectionLabel, SplitReveal } from "@/components/fx/Text";

/** The two interlocking diamond "F" marks (blue + red). Replace with the original logo SVG when available. */
export function DiamondMark({ size = 40, mono, className }: { size?: number; mono?: "white" | "ink"; className?: string }) {
  const b = mono === "white" ? "#F4EFE6" : "#048ECF";
  const r = mono === "white" ? "rgba(244,239,230,.6)" : "#AF2620";
  const t = mono === "white" ? "#06080C" : "#F4EFE6";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden>
      <rect x="20" y="20" width="42" height="42" rx="4" transform="rotate(45 41 41)" fill={b} />
      <rect x="38" y="38" width="42" height="42" rx="4" transform="rotate(45 59 59)" fill={r} />
      <text x="41" y="50" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill={t} textAnchor="middle">F</text>
      <text x="59" y="68" fontFamily="Georgia, serif" fontWeight="700" fontSize="26" fill={t} textAnchor="middle">F</text>
    </svg>
  );
}

export function Logo({ className, compactOnMobile }: { light?: boolean; className?: string; compactOnMobile?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2", className)}>
      <DiamondMark size={34} className="drop-shadow-[0_0_10px_rgba(4,142,207,.45)]" />
      <span className={cx("flex-col leading-none", compactOnMobile ? "hidden sm:flex" : "flex")}>
        <span className="font-display text-[0.95rem] font-semibold uppercase tracking-[-0.02em] text-text">Famous Foods</span>
        <span className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-dim">Wholesaler &amp; Retailer</span>
      </span>
    </span>
  );
}

export function VegDot({ veg, size = 16, className }: { veg: boolean; size?: number; className?: string }) {
  const c = veg ? "var(--veg)" : "var(--red-glow)";
  return (
    <span role="img" aria-label={veg ? "Vegetarian range" : "Non-vegetarian range"} title={veg ? "Veg" : "Non-Veg"}
      className={cx("inline-grid shrink-0 place-items-center rounded-[4px] border", className)}
      style={{ width: size, height: size, borderColor: c, boxShadow: `0 0 10px -2px ${c}` }}>
      {veg ? <span style={{ width: size * 0.42, height: size * 0.42, background: c, borderRadius: 999, boxShadow: `0 0 8px ${c}` }} />
        : <span style={{ width: 0, height: 0, borderLeft: `${size * 0.24}px solid transparent`, borderRight: `${size * 0.24}px solid transparent`, borderBottom: `${size * 0.4}px solid ${c}`, filter: `drop-shadow(0 0 4px ${c})` }} />}
    </span>
  );
}

export function Stars({ rating, count, size = 13, className }: { rating: number; count?: number; size?: number; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 font-mono text-[0.75rem]", className)}>
      <span className="relative inline-block leading-none" aria-label={`${rating} out of 5 stars`} role="img" style={{ fontSize: size }}>
        <span className="text-text/15">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-saffron" style={{ width: `${(rating / 5) * 100}%` }}>★★★★★</span>
      </span>
      <span className="text-text">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-dim">({count})</span>}
    </span>
  );
}

/** Section heading: optional [ 0X ] mono label, split-text title, sub. */
export function SectionHeading({ eyebrow, hindi, title, sub, center, as = "h2", className, n, size = "section" }: { eyebrow?: string; hindi?: string; title: React.ReactNode; sub?: React.ReactNode; center?: boolean; light?: boolean; as?: "h1" | "h2"; className?: string; n?: number | string; size?: "section" | "md" }) {
  return (
    <div className={cx("mb-10 sm:mb-14", center ? "mx-auto max-w-4xl text-center" : "max-w-5xl", className)}>
      {n !== undefined ? <SectionLabel n={n} label={eyebrow || ""} /> : eyebrow && <p className="mono-label mb-4 text-blue-glow">{eyebrow}</p>}
      {hindi && <p lang="hi" className="font-deva mb-2 text-xl text-saffron/90">{hindi}</p>}
      <SplitReveal as={as} className={cx("text-text", size === "section" ? "h-section" : "type-h3")}>{title}</SplitReveal>
      {sub && <p className={cx("mt-5 max-w-2xl text-base text-dim sm:text-lg", center && "mx-auto")}>{sub}</p>}
    </div>
  );
}

export function DiamondTick({ size = 104, color = "#048ECF" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="mx-auto" style={{ filter: `drop-shadow(0 0 24px ${color})` }}>
      <rect x="20" y="20" width="60" height="60" rx="6" transform="rotate(45 50 50)" fill="none" stroke={color} strokeWidth="2.5" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "draw .8s var(--ease) forwards" }} />
      <path d="M34 51 45 62 67 39" stroke="#F4EFE6" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "draw .5s .7s var(--ease) forwards" }} />
    </svg>
  );
}

export function Badge({ children, tone = "red" }: { children: React.ReactNode; tone?: "red" | "turmeric" | "blue" | "ink" }) {
  const c = {
    red: "border-red-glow/40 bg-red/25 text-text",
    turmeric: "border-saffron/40 bg-saffron/15 text-saffron",
    blue: "border-blue-glow/40 bg-blue/20 text-blue-glow",
    ink: "border-line-2 bg-surface text-text",
  }[tone];
  return <span className={cx("mono-label inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] backdrop-blur", c)}>{tone === "turmeric" && "◆"}{children}</span>;
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("relative z-[2] mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10", className)}>{children}</div>;
}

/** Compact page hero: giant outlined word behind a filled title. */
export function PageHero({ title, intro, hindi, eyebrow, children, outline, count }: { title: string; intro?: string; hindi?: string; eyebrow?: string; children?: React.ReactNode; outline?: string; count?: string }) {
  const word = (outline ?? title.split(" ").slice(-1)[0]).toUpperCase();
  return (
    <section className="relative overflow-hidden pb-10 pt-32 sm:pb-14 sm:pt-40">
      <p aria-hidden data-parallax="0.12" data-parallax-x className="outline-text pointer-events-none absolute -bottom-[0.18em] left-0 select-none whitespace-nowrap font-display text-[26vw] font-semibold leading-none tracking-[-0.05em] sm:text-[18vw]">{word}</p>
      <Container>
        <div className="flex flex-wrap items-center gap-3">
          {eyebrow && <p className="mono-label text-blue-glow">[ {eyebrow} ]</p>}
          {count && <p className="mono-label text-dim">[ {count} ]</p>}
        </div>
        {hindi && <p lang="hi" className="font-deva mt-4 text-xl text-saffron/90">{hindi}</p>}
        <SplitReveal as="h1" className="mt-4 max-w-5xl text-[clamp(44px,8vw,120px)] leading-[0.92] text-text">{title}</SplitReveal>
        {intro && <p className="mt-6 max-w-2xl text-base text-dim sm:text-lg">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}

/** ₹ smaller and raised, digits in mono. */
export function Price({ value, className, strike }: { value: string; className?: string; strike?: boolean }) {
  const v = value.replace(/^₹/, "");
  return <span className={cx("price", strike && "line-through decoration-1", className)}><span className="cur">₹</span>{v}</span>;
}
