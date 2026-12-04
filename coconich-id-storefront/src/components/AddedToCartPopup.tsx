"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatRupiah } from "@/data/products";

export default function AddedToCartPopup() {
  const { addedToast, dismissToast, openDrawer, totalItems } = useCart();

  if (!addedToast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:w-full sm:max-w-sm rounded-2xl border border-secondary/50 bg-background p-4 shadow-card backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Ditambahkan ke Keranjang</span>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Tutup notifikasi"
          className="rounded-full p-1 text-ink/50 hover:bg-cream hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-xl bg-cream/80 p-2.5 border border-secondary/25">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-background">
          <Image
            src={addedToast.image}
            alt={addedToast.name}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-sm font-bold text-ink">
            {addedToast.name}
          </p>
          {addedToast.variant && (
            <span className="inline-block rounded-full bg-secondary/25 px-2 py-0.5 text-[10px] font-medium text-primary">
              Varian: {addedToast.variant}
            </span>
          )}
          <p className="mt-0.5 text-xs font-semibold text-primary tabular-nums">
            {addedToast.quantity}x • {formatRupiah(addedToast.price * addedToast.quantity)}
          </p>
        </div>
      </div>

      <div className="mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={dismissToast}
          className="flex-1 rounded-full border border-secondary/60 bg-cream px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary"
        >
          Lanjut Belanja
        </button>
        <button
          type="button"
          onClick={openDrawer}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-background transition hover:bg-primary-dark"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Keranjang ({totalItems})</span>
        </button>
      </div>
    </div>
  );
}