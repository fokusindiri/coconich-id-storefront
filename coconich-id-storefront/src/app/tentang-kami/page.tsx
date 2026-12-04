import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Sparkles, MapPin, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Kenali cerita dan filosofi ${BUSINESS_INFO.brand}, brand F&B olahan kelapa muda fresh, unik, dan modern di ${BUSINESS_INFO.operatingArea}.`,
};

export default function TentangKamiPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
            Tentang Kami
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-5xl">
            Menyajikan Kesegaran Kelapa Muda dalam Konsep Modern
          </h1>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-secondary/40 bg-cream shadow-card">
              <Image
                src="/images/jelly-batok-utama.jpg"
                alt="Coconut Jelly Batok Coconich.id"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-soft px-4 py-1.5 text-xs font-semibold text-primary">
                <Calendar className="h-3.5 w-3.5" />
                Berdiri {BUSINESS_INFO.established}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-soft px-4 py-1.5 text-xs font-semibold text-primary">
                <MapPin className="h-3.5 w-3.5" />
                {BUSINESS_INFO.operatingArea}
              </span>
            </div>

            <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">
              Cerita & Filosofi {BUSINESS_INFO.brand}
            </h2>

            <p className="text-base leading-relaxed text-ink/80">
              {BUSINESS_INFO.description}
            </p>

            <div className="rounded-2xl border border-secondary/35 bg-cream p-6">
              <div className="flex items-center gap-2 text-primary font-serif font-bold text-lg">
                <Sparkles className="h-5 w-5" />
                <span>Fokus Sajian Kami</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Mulai dari penyajian ikonik di dalam batok kelapa asli hingga kemasan cup praktis dengan beragam varian rasa dan topping, setiap produk dirancang untuk memberikan sensasi dessert yang menyegarkan kapan saja.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/produk"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.