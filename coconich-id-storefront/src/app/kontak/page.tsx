import React from "react";
import type { Metadata } from "next";
import {
  MapPin,
  Clock,
  Mail,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description: `Hubungi ${BUSINESS_INFO.brand} melalui WhatsApp, email, Instagram, TikTok, atau kunjungi alamat kami di ${BUSINESS_INFO.address}, ${BUSINESS_INFO.operatingArea}.`,
};

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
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
                  <WhatsAppIcon className="h-5 w-5" />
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
                  <InstagramIcon className="h-5 w-5" />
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
                  <TikTokIcon className="h-5 w-5" />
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
                    <h2 className="font-serif text-xl font-bold text-ink">
                      Lokasi & Area Layanan
                    </h2>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="mt-1 text-xs font-medium text-primary">
                    Area layanan: {BUSINESS_INFO.operatingArea}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-primary">
                    <Clock className="h-5 w-5" />
                    <h2 className="font-serif text-xl font-bold text-ink">
                      Jam Operasional
                    </h2>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {BUSINESS_INFO.operatingHours}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-secondary/30">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pesan Langsung via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}