import React from "react";
import Link from "next/link";
import { MapPin, Clock, Mail, Phone, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";

export default function Footer() {
  return (
    <footer className="border-t border-secondary/30 bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <img
                src="/images/logo-coconich.jpg"
                alt={BUSINESS_INFO.brand}
                className="h-14 w-auto max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-primary">
                  {BUSINESS_INFO.brand}
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-wider uppercase text-ink/55">
                  Fresh Coconut Dessert
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/75">
              {BUSINESS_INFO.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-secondary/50 bg-background px-4 py-2 text-xs font-medium text-primary transition hover:border-primary hover:bg-primary hover:text-background"
              >
                Instagram ({BUSINESS_INFO.socials.instagramHandle})
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={BUSINESS_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-secondary/50 bg-background px-4 py-2 text-xs font-medium text-primary transition hover:border-primary hover:bg-primary hover:text-background"
              >
                TikTok ({BUSINESS_INFO.socials.tiktokHandle})
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-primary">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/produk" className="hover:text-primary transition-colors">
                  Katalog Produk
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-primary transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-primary transition-colors">
                  Kontak & Lokasi
                </Link>
              </li>
              <li>
                <Link href="/keranjang" className="hover:text-primary transition-colors">
                  Keranjang & Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-primary">
              Informasi Toko
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {BUSINESS_INFO.address}, {BUSINESS_INFO.operatingArea}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>Setiap Hari: {BUSINESS_INFO.operatingHours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary underline-offset-4 hover:underline"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-primary underline-offset-4 hover:underline"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-secondary/30 pt-6 text-xs text-ink/65 sm:flex-row">
          <p>
            © {BUSINESS_INFO.established} {BUSINESS_INFO.brand}. All rights reserved.
          </p>
          <p>Area Operasional: {BUSINESS_INFO.operatingArea}</p>
        </div>
      </div>
    </footer>
  );
}