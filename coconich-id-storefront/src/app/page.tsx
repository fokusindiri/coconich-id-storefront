import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Sparkles,
  MessageCircle,
  Leaf,
  Clock,
  MapPin,
} from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.brand} — Fresh Coconut Dessert`,
  description: `Nikmati aneka dessert kelapa muda segar, jelly kelapa batok, puding kelapa, dan menu pilihan ${BUSINESS_INFO.brand} di ${BUSINESS_INFO.operatingArea}.`,
};

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((item) => item.featured).slice(0, 6);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : PRODUCTS.slice(0, 6);

  return (
    <div className="bg-background text-ink">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-secondary/25 bg-cream/60">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-background px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary shadow-soft">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Fresh Coconut Dessert • {BUSINESS_INFO.operatingArea}</span>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl">
              Kesegaran Kelapa Muda Pilihan dalam Setiap Sajian
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-ink/80 sm:text-base">
              {BUSINESS_INFO.brand} menyajikan kreasi jelly kelapa batok, puding
              kelapa lembut, dan hidangan segar harian dengan cita rasa alami yang
              pas dinikmati kapan saja.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/produk"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-background shadow-soft transition hover:bg-primary-dark"
              >
                <span>Lihat Menu</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background px-6 py-3.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-cream"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pesan via WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-secondary/30 pt-5 text-xs font-medium text-ink/70">
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="h-4 w-4 text-primary" />
                Kelapa Muda Fresh Setiap Hari
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                {BUSINESS_INFO.operatingHours}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-secondary/40 bg-cream shadow-card">
              <Image
                src="/images/hero-coconut.jpg"
                alt={`${BUSINESS_INFO.brand} Fresh Coconut Dessert`}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Unggulan */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
                Pilihan Favorit
              </span>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-primary sm:text-4xl">
                Menu Unggulan {BUSINESS_INFO.brand}
              </h2>
            </div>

            <Link
              href="/produk"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:underline"
            >
              <span>Semua Produk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan & Info Singkat */}
      <section className="border-t border-secondary/25 bg-cream/50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-secondary/35 bg-background p-6 shadow-soft">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-primary">
                <Leaf className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-ink">
                Bahan Segar & Berkualitas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Diproses dari kelapa muda pilihan dengan takaran pas agar
                kesegaran alaminya tetap terasa di setiap suapan.
              </p>
            </div>

            <div className="rounded-2xl border border-secondary/35 bg-background p-6 shadow-soft">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-ink">
                Varian Unik & Modern
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Mulai dari jelly kelapa dalam batok hingga puding dan menu
                pelengkap yang cocok untuk camilan harian maupun acara.
              </p>
            </div>

            <div className="rounded-2xl border border-secondary/35 bg-background p-6 shadow-soft">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-ink">
                Pemesanan Mudah di {BUSINESS_INFO.operatingArea}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Pilih menu langsung di katalog, masukkan ke keranjang, lalu
                kirim pesanan praktis melalui WhatsApp resmi kami.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}