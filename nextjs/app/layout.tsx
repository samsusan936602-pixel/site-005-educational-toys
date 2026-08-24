import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ToastProvider } from "@/components/ui/Toast";
import { siteConfig } from "@/config/site";

const displayFont = Outfit({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const monoFont = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Sprout — Educational Toys & Learning Kits",
  description: "Browse hands-on learning toys across STEM, building, arts, puzzles, reading, and sensory play.",
  openGraph: { title: "Sprout — Educational Toys & Learning Kits", description: "Browse hands-on learning toys across six ways to play.", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${monoFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <div className="noise-overlay" />
        </ToastProvider>
      </body>
    </html>
  );
}
