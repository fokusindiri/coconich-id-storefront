"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { BUSINESS_INFO } from "@/config/business";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Produk" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openDrawer, totalItems, isHydrated } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-secondary/30 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo tanpa garis persegi / bingkai */}
        <Link href="/" className="group flex items-center gap-2.5">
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

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Buka keranjang belanja"
            title="Keranjang"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background shadow-soft transition hover:bg-primary-dark"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            {isHydrated && totalItems > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-ink shadow-sm tabular-nums">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/40 text-ink transition hover:border-primary hover:text-primary md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-secondary/25 bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-ink/85 transition hover:bg-cream hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}