import { siteConfig } from "@/site.config";
export const waLink = (text: string, number: string = siteConfig.whatsapp) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
