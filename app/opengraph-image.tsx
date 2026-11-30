import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Famous Foods — Wholesaler & Retailer, Mira Road, Mumbai";
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#14181F", color: "#FBF7F0", fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 30, color: "#E0A526", letterSpacing: 6 }}>WHOLESALER & RETAILER · MUMBAI</div>
        <div style={{ display: "flex", fontSize: 110, fontWeight: 800, marginTop: 16 }}>Famous Foods</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 20, color: "#d9d4cb" }}>Making life easier in your kitchen.</div>
        <div style={{ display: "flex", marginTop: 40, height: 8, width: 220 }}><div style={{ flex: 1, background: "#048ECF" }} /><div style={{ flex: 1, background: "#AF2620" }} /></div>
      </div>
    ),
    size,
  );
}
