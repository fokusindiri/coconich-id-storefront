import React from "react";
import type { Metadata } from "next";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description: `Hubungi ${BUSINESS_INFO.brand} melalui WhatsApp, email, Instagram, TikTok, atau kunjungi alamat kami di ${BUSINESS_INFO.address}, ${BUSINESS_INFO.operatingArea}.`,
};

function IgLogo() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokLogo() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function KontakPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
            Hubungi Kami
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary sm:text-4xl">
            Kontak & Lokasi {BUSINESS_INFO.brand}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
            Punya pertanyaan seputar menu atau ingin melakukan pemesanan? Hubungi kami melalui kanal resmi di bawah ini.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* WhatsApp */}
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-secondary/40 bg-cream/70 p-6 transition hover:border-primary hover:bg-background hover:shadow-soft"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-background transition group-hover:bg-primary-dark">
                  <Phone className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif text-lg font-bold text-ink">
                  WhatsApp Bisnis
                </h2>
                <p className="mt-1 text-sm font-medium text-primary">
                  {BUSINESS_INFO.whatsappDisplay}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                Chat Sekarang <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="group flex flex-col justify-between rounded-2xl border border-secondary/40 bg-cream/70 p-6 transition hover:border-primary hover:bg-background hover:shadow-soft"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-background transition group-hover:bg-primary-dark">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif text-lg font-bold text-ink">
                  Email
                </h2>
                <p className="mt-1 text-sm font-medium text-primary break-all">
                  {BUSINESS_INFO.email}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                Kirim Email <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>

            {/* Instagram */}
            <a
              href={BUSINESS_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-secondary/40 bg-cream/70 p-6 transition hover:border-primary hover:bg-background hover:shadow-soft"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-background transition group-hover:bg-primary-dark">
                  <IgLogo />
                </div>
                <h2 className="mt-4 font-serif text-lg font-bold text-ink">
                  Instagram
                </h2>
                <p className="mt-1 text-sm font-medium text-primary">
                  {BUSINESS_INFO.socials.instagramHandle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                Kunjungi Profil <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>

            {/* TikTok */}
            <a
              href={BUSINESS_INFO.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-secondary/40 bg-cream/70 p-6 transition hover:border-primary hover:bg-background hover:shadow-soft"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-background transition group-hover:bg-primary-dark">
                  <TikTokLogo />
                </div>
                <h2 className="mt-4 font-serif text-lg font-bold text-ink">
                  TikTok
                </h2>
                <p className="mt-1 text-sm font-medium text-primary">
                  {BUSINESS_INFO.socials.tiktokHandle}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                Lihat Konten <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-secondary/40 bg-cream p-7 shadow-soft">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-primary">
                    <MapPin className="h-5 w-5" />
                    <h2 className="font-serif text-xl font-bold">
                      Alamat & Area Operasional
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">
                    {BUSINESS_INFO.address}
                    <br />
                    {BUSINESS_INFO.operatingArea}
                  </p>
                </div>

                <div className="border-t border-secondary/30 pt-5">
                  <div className="flex items-center gap-2 text-primary">
                    <Clock className="h-5 w-5" />
                    <h2 className="font-serif text-xl font-bold">
                      Jam Operasional
                    </h2>
                  </div>
                  <p className="mt-2 text-sm text-ink/80">
                    Setiap Hari: <strong>{BUSINESS_INFO.operatingHours}</strong>
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={BUSINESS_INFO.socials.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-background transition hover:bg-primary-dark"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-primary bg-background px-6 py-3 text-sm font-semibold text-primary transition hover:bg-secondary-soft"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}