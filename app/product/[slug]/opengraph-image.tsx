import { ImageResponse } from "next/og";
import { getProduct, products } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { minPrice } from "@/lib/pricing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Famous Foods product";
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug)!;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FBF7F0", fontFamily: "serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "64px", width: "62%" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#035C88", fontWeight: 700 }}>FAMOUS FOODS · MUMBAI</div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 800, color: "#14181F", lineHeight: 1.05, marginTop: 24 }}>{p.name}</div>
          <div style={{ display: "flex", fontSize: 32, color: "#4a4f57", marginTop: 20 }}>{p.tagline}</div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 44, fontWeight: 800, color: "#AF2620" }}>from {formatINR(minPrice(p))}</div>
          <div style={{ display: "flex", marginTop: 36, height: 6, width: 160 }}><div style={{ flex: 1, background: "#048ECF" }} /><div style={{ flex: 1, background: "#AF2620" }} /></div>
        </div>
        <div style={{ display: "flex", width: "38%", alignItems: "center", justifyContent: "center", background: "#F1E8DA" }}>
          <div style={{ display: "flex", width: 300, height: 300, transform: "rotate(45deg)", background: "#048ECF", borderRadius: 28, alignItems: "center", justifyContent: "center" }}>
            <div style={{ display: "flex", width: 200, height: 200, background: "#AF2620", borderRadius: 20, transform: "translate(40px, 40px)" }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
