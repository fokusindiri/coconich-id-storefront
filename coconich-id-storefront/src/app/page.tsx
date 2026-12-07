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
  Camera,
} from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.brand} ” Fresh Coconut Dessert`,
  description: `Nikmati aneka dessert kelapa muda segar, jelly kelapa batok, puding kelapa, dan menu pilihan ${BUSINESS_INFO.brand} di Jakarta Barat.`,
};

const PHOTO_TESTIMONIALS = [
  {
    id: "testi-1",
    caption: "Testimoni Pelanggan #1",
    note: "Ulasan pelanggan Coconich.id",
    image: "/images/testimoni-1.jpg",
  },
  {
    id: "testi-2",
    caption: "Testimoni Pelanggan #2",
    note: "Ulasan pelanggan Coconich.id",
    image: "/images/testimoni-2.jpg",
  },
  {
    id: "testi-3",
    caption: "Testimoni Pelanggan #3",
    note: "Ulasan pelanggan Coconich.id",
    image: "/images/testimoni-3.jpg",
  },
  {
    id: "testi-4",
    caption: "Testimoni Pelanggan #4",
    note: "Ulasan pelanggan Coconich.id",
    image: "/images/testimoni-4.jpg",
  },
  {
    id: "testi-5",
    caption: "Testimoni Pelanggan #5",
    note: "Ulasan pelanggan Coconich.id",
    image: "/images/testimoni-5.jpg",
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((item) => item.featured).slice(0, 6);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : PRODUCTS.slice(0, 6);
  const marqueeTestimonials = [...PHOTO_TESTIMONIALS, ...PHOTO_TESTIMONIALS];

  return (
    <div className="bg-background text-ink">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-secondary/25 bg-cream/60">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-background px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary shadow-soft">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Fresh Coconut Dessert Jakarta Barat</span>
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

              <a
                href="https://gofood.link/a/Vc47Vzs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E53935] px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-[#C62828]"
              >
                <span>Pesan via GoFood</span>
                <ArrowRight className="h-4 w-4" />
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

          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative aspect-square w-full max-w-[1080px] overflow-hidden rounded-3xl border border-secondary/45 bg-cream shadow-card ring-1 ring-ink/5">
              <Image
                src="/images/jelly-batok-utama.jpg"
                alt={`Jelly Kelapa Batok ${BUSINESS_INFO.brand}`}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 540px"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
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

      {/* Keunggulan & Info Singkat (Di atas Testimoni) */}
      <section className="border-t border-secondary/25 bg-cream/60 py-14 sm:py-16">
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
                Pemesanan Mudah di Jakarta Barat
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Pilih menu langsung di katalog, masukkan ke keranjang, lalu
                kirim pesanan praktis melalui WhatsApp resmi kami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimoni Foto (Bergerak Slow) */}
      <section className="overflow-hidden border-t border-secondary/25 bg-cream/40 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
                <Camera className="h-3.5 w-3.5" />
                Kata Mereka
              </span>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-primary sm:text-4xl">
                Testimoni Pelanggan {BUSINESS_INFO.brand}
              </h2>
            </div>
            <p className="text-xs text-ink/65 sm:text-sm">
              Dokumentasi & ulasan pelanggan
            </p>
          </div>
        </div>

        <div className="relative mt-8 w-full overflow-hidden">
          <div className="animate-marquee-slow gap-4 px-4 hover:[animation-play-state:paused] sm:gap-5 sm:px-6">
            {marqueeTestimonials.map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className="group flex w-[220px] shrink-0 flex-col overflow-hidden rounded-2xl border border-secondary/35 bg-background shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:w-[240px]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
                  <Image
                    src={item.image}
                    alt={item.caption}
                    fill
                    sizes="240px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-xs font-bold text-ink">{item.caption}</p>
                  <p className="mt-0.5 text-[11px] text-ink/60">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}