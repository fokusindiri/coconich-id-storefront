
import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock } from "lucide-react";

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
            Pilih kreasi dessert favoritmu, tentukan varian dan jumlah pesanan,
            lalu lanjutkan pemesanan langsung melalui WhatsApp.
          </p>
        </div>

        {/* Informasi Pre-Order */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-secondary/40 bg-cream/70 p-4 sm:p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background text-primary">
            <Clock className="h-5 w-5" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-semibold text-primary">
                Pemesanan Minimal H-1
              </h2>

              <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold tracking-wide text-background">
                PO H-1
              </span>
            </div>

            <p className="mt-1 text-sm leading-relaxed text-ink/75">
              Seluruh produk Coconich dibuat berdasarkan pesanan. Lakukan
              pemesanan minimal 1 hari sebelumnya.
            </p>
          </div>
        </div>

        {/* Product Catalog */}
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
