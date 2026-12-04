"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatRupiah } from "@/data/products";
import CheckoutForm from "./CheckoutForm";

export default function CartPageClient() {
  const {
    items,
    isHydrated,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalItems,
  } = useCart();

  if (!isHydrated) {
    return (
      <div className="py-20 text-center text-sm text-ink/60">
        Memuat keranjang belanja...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cream text-primary">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h2 className="mt-6 font-serif text-2xl font-bold text-ink">
          Keranjang Belanja Anda Kosong
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">
          Belum ada produk di keranjang. Silakan pilih dessert kelapa muda segar dari katalog kami terlebih dahulu.
        </p>
        <Link
          href="/produk"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-background shadow-soft transition hover:bg-primary-dark"
        >
          <span>Jelajahi Katalog Produk</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between">
          <Link
            href="/produk"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Tambah Produk Lain</span>
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-ink/55 hover:text-red-600"
          >
            Kosongkan Keranjang
          </button>
        </div>

        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item.key}
              className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-secondary/35 bg-background p-4 shadow-soft"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-cream">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/produk/${item.slug}`}
                      className="font-serif text-lg font-bold text-ink hover:text-primary"
                    >
                      {item.name}
                    </Link>
                    {item.variant && (
                      <span className="mt-1 inline-block rounded-full bg-secondary-soft px-2.5 py-0.5 text-xs font-medium text-primary">
                        Varian: {item.variant}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`Hapus ${item.name}`}
                    className="rounded-lg p-1.5 text-ink/45 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-medium text-ink/70">
                    {formatRupiah(item.price)} / item
                  </span>

                  <div className="flex items-center gap-4">
                    <div className="inline-flex items-center rounded-full border border-secondary/50 bg-cream">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.key)}
                        aria-label="Kurangi jumlah"
                        className="p-2 text-primary hover:bg-background rounded-l-full"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.key)}
                        aria-label="Tambah jumlah"
                        className="p-2 text-primary hover:bg-background rounded-r-full"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-primary">
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-5">
        <div className="rounded-3xl border border-secondary/40 bg-cream/60 p-6 sm:p-7 shadow-soft">
          <h2 className="font-serif text-xl font-bold text-primary">
            Ringkasan & Checkout WhatsApp
          </h2>
          <p className="mt-1 text-xs text-ink/65">
            Total {totalItems} item dalam keranjang ({formatRupiah(subtotal)}).
          </p>
          <div className="mt-5">
            <CheckoutForm />
          </div>
        </div>
      </div>
    </div>
  );
}
