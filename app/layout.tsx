import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { AnnouncementBar, Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/MobileNav";
import { ConsentAndAnalytics, StoreHydrator } from "@/components/layout/Extras";
import { LazyOverlays } from "@/components/layout/LazyOverlays";
import { StoreOnly } from "@/components/layout/StoreOnly";
import { PageTracker } from "@/components/PageTracker";
import { JsonLd, localBusinessLd, orgLd } from "@/components/JsonLd";
import { DevPlaceholderWarning } from "@/components/DevPlaceholderWarning";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-fraunces", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm-sans", display: "swap" });
const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-tiro", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "Famous Foods – Fresh Masalas, Birista & Ghee, Mumbai", template: "%s | Famous Foods" },
  description: "Fresh ginger garlic paste, golden birista, ready-to-cook masalas, pickles, desi cow ghee and chai patti — made in small batches in Mira Road, Mumbai since 2020. Pan-India delivery and wholesale supply.",
  applicationName: "Famous Foods",
  openGraph: { type: "website", siteName: "Famous Foods", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/logo-mark.svg" },
};
export const viewport: Viewport = { themeColor: "#FBF7F0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${dmSans.variable} ${tiro.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <StoreOnly>
          <AnnouncementBar />
          <Header />
        </StoreOnly>
        <main id="main" className="relative z-[2] flex-1">{children}</main>
        <StoreOnly>
          <Footer />
          <WhatsAppFloat />
          <ConsentAndAnalytics />
          <PageTracker />
        </StoreOnly>
        <LazyOverlays />
        <StoreHydrator />
        <DevPlaceholderWarning />
        <JsonLd data={[orgLd(), localBusinessLd()]} />
      </body>
    </html>
  );
}
