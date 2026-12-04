import React, { Suspense } from "react";
import type { Metadata } from "next";
import ProductCatalogClient from "@/components/ProductCatalogClient";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description: `Jelajahi seluruh menu olahan kelapa muda dan dessert segar dari ${BUSINESS_INFO.brand}: Jelly Kelapa, Puding Kelapa, dan Menu Lainnya.`,
};

export default function ProdukPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
            Katalog Menu
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
            Produk {BUSINESS_INFO.brand}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
            Pilih kreasi dessert favoritmu, tentukan varian dan jumlah pesanan, lalu lanjutkan pemesanan langsung melalui WhatsApp.
          </p>
        </div>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-ink/60">
                Memuat katalog produk...
              </div>
            }
          >
            <ProductCatalogClient />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
