const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
/** ₹1,24,500 — Indian digit grouping */
export const formatINR = (n: number) => inr.format(Math.round(n));
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
/** Size string to grams/ml (approx) for bulk nudges. */
export function sizeToGrams(size: string): number {
  const m = size.toLowerCase().match(/([\d.]+)\s*(kg|g|ml|l)\b/);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  return m[2] === "kg" || m[2] === "l" ? n * 1000 : n;
}
export function formatDate(d: Date) {
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}
