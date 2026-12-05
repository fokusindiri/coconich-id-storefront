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
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
            Cerita & Filosofi {BUSINESS_INFO.brand}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base">
            {BUSINESS_INFO.brand} menghadirkan olahan kelapa muda segar dengan sentuhan modern yang tetap menjaga cita rasa alami.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 items-center">
          <div className="space-y-4 text-sm leading-relaxed text-ink/80 sm:text-base">
            <p>
              Kami memilih kelapa muda pilihan setiap hari untuk menyajikan kreasi minuman dan hidangan yang menyegarkan serta ramah di lidah.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-medium text-primary">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {BUSINESS_INFO.operatingArea}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" /> {BUSINESS_INFO.operatingHours}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" /> Fresh Setiap Hari
              </span>
            </div>
            <div className="pt-4">
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-background transition hover:bg-primary-dark"
              >
                Hubungi Kami <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-secondary/40 bg-cream shadow-soft">
            <Image
              src="/images/hero-coconut.jpg"
              alt={BUSINESS_INFO.brand}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}