import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono, Tiro_Devanagari_Hindi, Unbounded } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { paymentMode } from "@/lib/server/env";
import { AnnouncementBar, Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav, WhatsAppFloat } from "@/components/layout/MobileNav";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/Search";
import { WishlistDrawer } from "@/components/layout/Wishlist";
import { QuickView } from "@/components/product/QuickView";
import { ConsentAndAnalytics, StoreHydrator, TestModeBanner, WelcomePopup } from "@/components/layout/Extras";
import { Atmosphere } from "@/components/fx/Atmosphere";
import { SmoothScroll } from "@/components/fx/SmoothScroll";
import { ScrollProgress } from "@/components/fx/ScrollProgress";
import { Cursor } from "@/components/fx/Cursor";
import { Preloader } from "@/components/fx/Preloader";
import { PageTransition } from "@/components/fx/PageTransition";
import { JsonLd, localBusinessLd, orgLd } from "@/components/JsonLd";

// Display / body: Unbounded + Inter Tight (the brief's fallback for Clash Display + Satoshi, which are Fontshare-only).
const unbounded = Unbounded({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-unbounded", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-inter-tight", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-instrument", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-tiro", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Famous Foods — Fresh Masalas, Birista, Ghee & Pickles | Mira Road, Mumbai", template: "%s | Famous Foods Mumbai" },
  description: "Fresh ginger garlic paste, golden birista, ready-to-cook masalas, pickles, desi cow ghee and chai patti — made in small batches in Mira Road, Mumbai since 2020. Pan-India delivery and wholesale supply.",
  applicationName: "Famous Foods",
  openGraph: { type: "website", siteName: "Famous Foods", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/logo-mark.svg" },
};
export const viewport: Viewport = { themeColor: "#06080C", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${unbounded.variable} ${interTight.variable} ${instrument.variable} ${jetbrains.variable} ${tiro.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-text">Skip to content</a>
        <Atmosphere />
        <ScrollProgress />
        <div id="top-bars" className="relative z-[61]">
          <TestModeBanner mode={paymentMode()} />
          <AnnouncementBar />
        </div>
        <Header />
        <main id="main" className="relative z-[2] flex-1">{children}</main>
        <Footer />
        <MobileBottomNav />
        <WhatsAppFloat />
        <CartDrawer />
        <WishlistDrawer />
        <SearchOverlay />
        <QuickView />
        <WelcomePopup />
        <Preloader />
        <PageTransition />
        <Cursor />
        <SmoothScroll />
        <ConsentAndAnalytics />
        <StoreHydrator />
        <JsonLd data={[orgLd(), localBusinessLd()]} />
      </body>
    </html>
  );
}
