/**
 * Static text helpers. The previous theme animated these (split reveals, scrambles, counters, marquees);
 * the warm redesign keeps them as plain, fast, accessible text.
 */
import type { ReactNode } from "react";

export function SplitReveal({ children, as: Tag = "h2", className }: { children: ReactNode; as?: "h1" | "h2" | "h3" | "p" | "span"; className?: string; delay?: number }) {
  return <Tag className={className}>{children}</Tag>;
}
export function Scramble({ text, className }: { text: string; className?: string; onReveal?: boolean }) {
  return <span className={className}>{text}</span>;
}
/** Small section eyebrow — no numbering. */
export function SectionLabel({ label, className }: { n?: string | number; label: string; className?: string }) {
  return label ? <p className={["eyebrow mb-3", className].filter(Boolean).join(" ")}>{label}</p> : null;
}
export function FlipCounter({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  return <span className={className}>{value.toLocaleString("en-IN")}{suffix}</span>;
}
