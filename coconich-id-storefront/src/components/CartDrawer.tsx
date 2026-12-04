"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatRupiah } from "@/data/products";
import CheckoutForm from "./CheckoutForm";

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    totalItems,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja"
    >
      <div className="flex-1" onClick={closeDrawer} />

      <div className="flex h-full w-full max-w-md flex-col bg-background shadow-2xl">
        <div className="flex items-center justify-between border-b border-secondary/30 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="font-serif text-lg font-bold text-primary">
              Keranjang ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Tutup keranjang"
            className="rounded-full p-2 text-ink/70 hover:bg-cream hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-primary">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-ink">
                Keranjang Masih Kosong
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-ink/65">
                Jelajahi pilihan dessert kelapa muda segar dari Coconich.id dan tambahkan ke keranjang Anda.
              </p>
              <Link
                href="/produk"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-background hover:bg-primary-dark"
              >
                <span>Lihat Menu</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3.5 rounded-2xl border border-secondary/30 bg-cream/60 p-3"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-background">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-sm font-semibold text-ink leading-tight">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Hapus ${item.name}`}
                            className="text-ink/45 hover:text-red-600 transition"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        {item.variant && (
                          <span className="mt-0.5 inline-block rounded-full bg-secondary/25 px-2 py-0.5 text-[10px] font-medium text-primary">
                            Varian: {item.variant}
                          </span>
                        )}
                        <p className="mt-1 text-xs font-semibold text-primary">
                          {formatRupiah(item.price)}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-secondary/50 bg-background">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.key)}
                            aria-label="Kurangi jumlah"
                            className="p-1.5 text-primary hover:bg-cream rounded-l-full"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.key)}
                            aria-label="Tambah jumlah"
                            className="p-1.5 text-primary hover:bg-cream rounded-r-full"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-xs font-bold text-ink">
                          {formatRupiah(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-secondary/30 pt-5">
                <h3 className="font-serif text-base font-bold text-primary mb-3">
                  Informasi Pemesanan
                </h3>
                <CheckoutForm compact />
              </div>

              <div className="text-center pb-2">
                <Link
                  href="/keranjang"
                  onClick={closeDrawer}
                  className="text-xs font-medium text-primary underline underline-offset-4 hover:text-primary-dark"
                >
                  Buka Halaman Keranjang Penuh
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
