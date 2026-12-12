"use client";
import Link from "next/link";
import { useState } from "react";
import { cx } from "@/lib/format";
import { FlipCounter } from "@/components/fx/Text";

/** Plain wrapper (the warm design uses no scroll animations). */
export function Reveal({ children, className }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  return <div className={className}>{children}</div>;
}

export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  return <FlipCounter value={to} suffix={suffix} className={className} />;
}

type BtnProps = { href?: string; onClick?: () => void; children: React.ReactNode; variant?: "blue" | "red" | "outline-light" | "outline" | "ghost" | "white" | "primary"; size?: "md" | "lg" | "sm"; className?: string; magnetic?: boolean; type?: "button" | "submit"; disabled?: boolean; ariaLabel?: string; external?: boolean; label?: string };
const styles = {
  primary: "btn btn-primary", red: "btn btn-primary",
  blue: "btn btn-outline", outline: "btn btn-outline",
  "outline-light": "btn border-[1.5px] border-white text-white hover:bg-white hover:text-primary",
  ghost: "btn btn-ghost", white: "btn btn-white",
};
const sizes = { sm: "h-11 px-5 text-sm", md: "h-12 px-6 text-[0.95rem]", lg: "h-[52px] px-7 text-base" };

/** Pill button. Primary = brand primary fill; outline = primary border. */
export function Button({ href, onClick, children, variant = "primary", size = "md", className, type = "button", disabled, ariaLabel, external, label }: BtnProps) {
  const cls = cx(styles[variant], sizes[size], "disabled:cursor-not-allowed disabled:opacity-50", className);
  const inner = label ?? children;
  if (href) {
    return external
      ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel} onClick={onClick}>{inner}</a>
      : <Link href={href} className={cls} aria-label={ariaLabel} onClick={onClick}>{inner}</Link>;
  }
  return <button type={type} disabled={disabled} aria-label={ariaLabel} onClick={onClick} className={cls}>{inner}</button>;
}

export function Accordion({ items, className, defaultOpen = -1 }: { items: { q: string; a: React.ReactNode }[]; className?: string; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx("card divide-y divide-line overflow-hidden rounded-2xl", className)}>
      {items.map((it, i) => {
        const id = `acc-${it.q.replace(/\W+/g, "-").slice(0, 30)}-${i}`;
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3 className="font-sans text-base font-semibold tracking-normal text-ink">
              <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)} className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left hover:text-primary">
                <span>{it.q}</span>
                <span aria-hidden className={cx("grid h-7 w-7 shrink-0 place-items-center rounded-full bg-beige text-lg leading-none text-primary transition-transform duration-200", isOpen && "rotate-45")}>+</span>
              </button>
            </h3>
            <div id={id} role="region" hidden={!isOpen} className="px-5 pb-5 text-muted">{it.a}</div>
          </div>
        );
      })}
    </div>
  );
}

/** Hover lift + 3% image zoom (desktop). */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export function Marquee() { return null; }
