import React from "react";
import type { Metadata } from "next";
import CartPageClient from "@/components/CartPageClient";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Keranjang & Checkout",
  description: `Periksa pesanan Anda dan selesaikan checkout langsung ke WhatsApp resmi ${BUSINESS_INFO.brand}.`,
};

export default function KeranjangPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
            Pemesanan
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
            Keranjang Belanja
          </h1>
        </div>
        <CartPageClient />
      </div>
    </div>
  );
}
