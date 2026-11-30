import { siteConfig } from "@/site.config";
import { formatDate } from "./format";

export function deliveryEstimate(pincode: string, from = new Date()) {
  const pin = pincode.trim();
  if (!/^[1-9]\d{5}$/.test(pin)) return null;
  const { sameCity, metro, rest } = siteConfig.delivery;
  const zone = sameCity.prefixes.some((p) => pin.startsWith(p)) ? sameCity : metro.prefixes.some((p) => pin.startsWith(p)) ? metro : rest;
  const add = (d: number) => { const x = new Date(from); x.setDate(x.getDate() + d); return x; };
  return { zone: zone.label, minDays: zone.minDays, maxDays: zone.maxDays, text: `${formatDate(add(zone.minDays))} – ${formatDate(add(zone.maxDays))}` };
}
export function genericEta(from = new Date()) {
  const add = (d: number) => { const x = new Date(from); x.setDate(x.getDate() + d); return x; };
  return `${formatDate(add(2))} – ${formatDate(add(7))}`;
}
