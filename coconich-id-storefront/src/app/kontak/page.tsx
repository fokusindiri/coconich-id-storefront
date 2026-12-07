
import React from "react";
import type { Metadata } from "next";
import {
  ArrowRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  ExternalLink,
} from "lucide-react";

import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Kontak Kami",
  description: `Hubungi ${BUSINESS_INFO.brand} untuk pemesanan dan informasi produk.`,
};

export default function KontakPage() {
  return (
    <div className="bg-background text-ink">
      {/* Hero */}
      <section className="border-b border-secondary/25 bg-cream/60 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
            Hubungi Kami
          </span>

          <h1 className="mt-3 max-w-2xl font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
            Ada yang Ingin Kamu Tanyakan?
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/75 sm:text-base">
            Kami siap membantu kamu mendapatkan informasi produk,
            konsultasi menu, hingga melakukan pemesanan {BUSINESS_INFO.brand}.
          </p>

          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-background shadow-soft transition hover:bg-primary-dark"
          >
            <MessageCircle className="h-4 w-4" />
            Hubungi via WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* WhatsApp */}
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-secondary/35 bg-background p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-primary">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-lg font-bold text-primary">
                WhatsApp
              </h2>
              <p className="mt-2 text-sm text-ink/75">
                {BUSINESS_INFO.whatsappDisplay}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Chat Sekarang <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="rounded-2xl border border-secondary/35 bg-background p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-lg font-bold text-primary">
                Email
              </h2>
              <p className="mt-2 break-all text-sm text-ink/75">
                {BUSINESS_INFO.email}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Kirim Email <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            {/* Operating Hours */}
            <div className="rounded-2xl border border-secondary/35 bg-background p-6 shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-primary">
                <Clock className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-lg font-bold text-primary">
                Jam Operasional
              </h2>
              <p className="mt-2 text-sm text-ink/75">
                {BUSINESS_INFO.operatingHours}
              </p>
              <p className="mt-4 text-xs text-ink/55">
                Kami siap melayani pertanyaan dan pesananmu.
              </p>
            </div>
          </div>

          {/* Address */}
          <div className="mt-8 grid grid-cols-1 gap-6 rounded-3xl border border-secondary/35 bg-cream/60 p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-primary">
                <MapPin className="h-6 w-6" />
              </div>

              <h2 className="mt-5 font-serif text-2xl font-bold text-primary">
                Lokasi Kami
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {BUSINESS_INFO.address}
                <br />
                {BUSINESS_INFO.operatingArea}
              </p>

              <a
                href={BUSINESS_INFO.socials.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary-dark"
              >
                Buka Google Maps
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-2xl border border-secondary/30 bg-background p-6">
              <h3 className="font-serif text-lg font-bold text-primary">
                Area Layanan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {BUSINESS_INFO.operatingArea}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">
                Untuk informasi ketersediaan produk dan pemesanan, silakan
                hubungi kami melalui WhatsApp.
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
              Ikuti Perjalanan Kami
            </span>

            <h2 className="mt-2 font-serif text-2xl font-bold text-primary sm:text-3xl">
              Temukan {BUSINESS_INFO.brand} di Media Sosial
            </h2>

            <p className="mt-3 text-sm text-ink/70">
              Ikuti update produk, kreasi dessert, dan informasi terbaru kami.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-background px-5 py-3 text-sm font-semibold text-primary transition hover:bg-cream"
              >
                <Instagram className="h-4 w-4" />
                {BUSINESS_INFO.socials.instagramHandle}
              </a>

              <a
                href={BUSINESS_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-background px-5 py-3 text-sm font-semibold text-primary transition hover:bg-cream"
              >
                <Music2 className="h-4 w-4" />
                {BUSINESS_INFO.socials.tiktokHandle}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
