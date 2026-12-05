import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  Leaf,
  HeartHandshake,
  ShoppingBag,
} from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Kenali cerita dan filosofi ${BUSINESS_INFO.brand}, brand F&B olahan kelapa muda fresh, unik, dan modern di ${BUSINESS_INFO.operatingArea}.`,
};

const BRAND_PILLARS = [
  {
    icon: Leaf,
    title: "Kelapa Muda Pilihan",
    description:
      "Setiap butir kelapa dipilih langsung berdasarkan tingkat kesegaran dan kelembutan dagingnya untuk menjaga rasa manis alami.",
  },
  {
    icon: Sparkles,
    title: "Kreasi Modern & Autentik",
    description:
      "Memadukan penyajian klasik seperti batok kelapa asli dengan tekstur jelly dan puding lembut yang digemari berbagai kalangan.",
  },
  {
    icon: HeartHandshake,
    title: "Dibuat Fresh Setiap Hari",
    description:
      "Diracik secara higienis dalam batch harian tanpa pengawet berlebih sehingga kesegarannya selalu terjaga saat tiba di tangan Anda.",
  },
];

export default function TentangKamiPage() {
  return (
    <div className="bg-background text-ink">
      {/* Hero Section */}
      <section className="border-b border-secondary/25 bg-cream/60 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-background px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary shadow-soft">
              <Sparkles className="h-3.5 w-3.5" />
              Tentang Kami
            </span>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Cerita & Filosofi {BUSINESS_INFO.brand}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base lg:text-lg">
              {BUSINESS_INFO.brand} menghadirkan pengalaman menikmati olahan
              kelapa muda segar dengan sentuhan modern—ringan, menyegarkan,
              dan tetap mempertahankan kemurnian rasa tropis alami.
            </p>
          </div>

          {/* Info Highlight Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
            <div className="flex items-start gap-3 rounded-2xl border border-secondary/35 bg-background p-4 shadow-soft">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-primary">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/55">
                  Area Layanan
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  {BUSINESS_INFO.operatingArea}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-secondary/35 bg-background p-4 shadow-soft">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-primary">
                <Clock className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/55">
                  Jam Operasional
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  {BUSINESS_INFO.operatingHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-secondary/35 bg-background p-4 shadow-soft">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-primary">
                <Leaf className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/55">
                  Standar Sajian
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  100% Kelapa Muda Segar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Visual Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Image Showcase */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-secondary/40 bg-cream shadow-card">
                <Image
                  src="/images/hero-jelly-batok-utama.jpg"
                  alt={`Sajian segar ${BUSINESS_INFO.brand}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-secondary/40 bg-background/95 px-3.5 py-2 text-xs font-semibold text-primary shadow-soft backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>Freshly Crafted Coconut Dessert</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Narrative Content */}
            <div className="space-y-5 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
                Perjalanan Rasa
              </span>
              <h2 className="font-serif text-2xl font-bold leading-snug text-primary sm:text-3xl">
                Dari Bahan Alami Tropis Menjadi Dessert Favorit Harian
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-ink/80 sm:text-base">
                <p>
                  Kami percaya dessert yang nikmat tidak harus terasa berat.
                  Berawal dari kecintaan terhadap kesegaran air dan daging
                  kelapa muda, {BUSINESS_INFO.brand} meracik setiap menu dengan
                  keseimbangan rasa manis yang pas dan tekstur yang lembut di
                  lidah.
                </p>
                <p>
                  Mulai dari penyajian ikonik di dalam batok kelapa asli hingga
                  kemasan praktis untuk dinikmati bersama keluarga maupun rekan
                  kerja, setiap porsi disiapkan dengan perhatian penuh pada
                  kualitas dan kebersihan.
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/produk"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background shadow-soft transition hover:bg-primary-dark sm:w-auto"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Jelajahi Menu</span>
                </Link>
                <Link
                  href="/kontak"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-background px-6 py-3 text-sm font-semibold text-primary transition hover:border-primary hover:bg-cream sm:w-auto"
                >
                  <span>Hubungi Kami</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars Section */}
      <section className="border-t border-secondary/25 bg-cream/50 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
              Nilai Kami
            </span>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-primary sm:text-3xl">
              Mengapa Memilih {BUSINESS_INFO.brand}?
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {BRAND_PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-2xl border border-secondary/35 bg-background p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-primary">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA Card */}
          <div className="mt-12 rounded-3xl border border-secondary/40 bg-cream p-6 shadow-soft sm:p-8 lg:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                  Siap Menikmati Kesegaran {BUSINESS_INFO.brand}?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/80 sm:text-base">
                  Pilih varian dessert kelapa favorit Anda atau konsultasikan
                  pesanan dalam jumlah khusus langsung bersama tim kami.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/produk"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-background transition hover:bg-primary-dark sm:w-auto"
                >
                  <span>Lihat Semua Produk</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/kontak"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-background px-6 py-3.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-background/80 sm:w-auto"
                >
                  <span>Kontak & Lokasi</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}