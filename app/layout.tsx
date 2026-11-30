import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Tiro_Devanagari_Hindi } from "next/font/google";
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
import { ConsentAndAnalytics, OpeningLoader, StoreHydrator, TestModeBanner, WelcomePopup } from "@/components/layout/Extras";
import { JsonLd, localBusinessLd, orgLd } from "@/components/JsonLd";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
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
export const viewport: Viewport = { themeColor: "#FBF7F0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} ${tiro.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <TestModeBanner mode={paymentMode()} />
        <AnnouncementBar />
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
        <OpeningLoader />
        <ConsentAndAnalytics />
        <StoreHydrator />
        <JsonLd data={[orgLd(), localBusinessLd()]} />
      </body>
    </html>
  );
}
