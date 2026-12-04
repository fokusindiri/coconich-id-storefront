import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AddedToCartPopup from "@/components/AddedToCartPopup";
import { BUSINESS_INFO } from "@/config/business";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_INFO.brand} — A Fresh Way to Enjoy Coconut`,
    template: `%s | ${BUSINESS_INFO.brand}`,
  },
  description:
    "Coconich.id menghadirkan kreasi dessert kelapa muda yang fresh, unik, dan modern di Jakarta Barat. Pesan Coconut Jelly Batok, Puding Kelapa, dan dessert pilihan langsung via WhatsApp.",
  keywords: [
    "Coconich.id",
    "Jelly Kelapa",
    "Coconut Jelly Batok",
    "Puding Kelapa",
    "Dessert Kelapa Muda",
    "Jakarta Barat",
  ],
  openGraph: {
    title: `${BUSINESS_INFO.brand} — A Fresh Way to Enjoy Coconut`,
    description:
      "Nikmati kesegaran kelapa muda dalam kreasi dessert yang fresh, unik, dan dibuat untuk menemani setiap momen spesialmu.",
    siteName: BUSINESS_INFO.brand,
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-background font-sans text-ink antialiased">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <AddedToCartPopup />
        </CartProvider>
      </body>
    </html>
  );
}