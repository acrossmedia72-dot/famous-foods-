import { siteConfig } from "@/site.config";

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
const abs = (p: string) => new URL(p, siteConfig.url).toString();
export const orgLd = () => ({
  "@context": "https://schema.org", "@type": "Organization", name: siteConfig.brandName, url: siteConfig.url, logo: abs("/images/logo-mark.svg"),
  sameAs: [siteConfig.instagram], contactPoint: { "@type": "ContactPoint", telephone: siteConfig.phoneRaw, contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "hi"] },
});
export const localBusinessLd = () => ({
  "@context": "https://schema.org", "@type": "GroceryStore", name: siteConfig.brandName, image: abs("/images/about/shop-counter.svg"), url: siteConfig.url, telephone: siteConfig.phoneRaw, email: siteConfig.email,
  priceRange: "₹₹", foundingDate: String(siteConfig.since),
  address: { "@type": "PostalAddress", streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`, addressLocality: siteConfig.address.city, addressRegion: siteConfig.address.state, postalCode: siteConfig.address.pincode, addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: siteConfig.address.geo.lat, longitude: siteConfig.address.geo.lng },
  openingHours: siteConfig.hoursSchema,
});
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});
export { abs };
