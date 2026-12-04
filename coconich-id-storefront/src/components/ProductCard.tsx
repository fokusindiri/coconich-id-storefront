"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Eye } from "lucide-react";
import { Product, formatRupiah } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(
    product.variants && product.variants.length > 0 ? product.variants[0] : undefined
  );

  const handleQuickAdd = () => {
    if (product.status !== "Tersedia") return;
    addToCart(product, 1, selectedVariant);
  };

  return (
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-secondary/30 bg-background shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link
        href={`/produk/${product.slug}`}
        className="relative aspect-square w-full shrink-0 overflow-hidden bg-cream"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-background/95 px-2.5 py-0.5 text-[10px] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px] font-semibold text-primary shadow-sm backdrop-blur-sm">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 min-w-0 flex-col p-3 sm:p-5">
        <Link
          href={`/produk/${product.slug}`}
          className="group-hover:text-primary transition-colors"
        >
          <h3 className="font-serif text-sm sm:text-lg font-semibold leading-snug text-ink group-hover:text-primary line-clamp-2 min-h-[2.4rem] sm:min-h-[2.75rem]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 sm:mt-1.5 line-clamp-3 text-[11px] sm:text-xs leading-relaxed text-ink/70">
          {product.description}
        </p>

        {product.variants && product.variants.length > 0 && (
          <div className="mt-2.5 sm:mt-3">
            <span className="block text-[10px] sm:text-[11px] font-medium text-ink/60 mb-1 sm:mb-1.5">
              Pilih Varian:
            </span>
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {product.variants.map((variant) => {
                const active = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-medium transition ${
                      active
                        ? "bg-primary text-background"
                        : "bg-cream text-ink/75 hover:bg-secondary/30"
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-auto pt-3 sm:pt-4 flex flex-col gap-2 border-t border-secondary/25">
          <div className="min-w-0">
            <span className="block text-[10px] sm:text-[11px] text-ink/55">Harga</span>
            <span className="block whitespace-nowrap shrink-0 text-[11px] sm:text-sm lg:text-base font-bold text-primary tabular-nums">
              {formatRupiah(product.price)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/produk/${product.slug}`}
              aria-label={`Lihat detail ${product.name}`}
              title={`Lihat detail ${product.name}`}
              className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-secondary/50 text-primary transition hover:border-primary hover:bg-cream"
            >
              <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={product.status !== "Tersedia"}
              className="inline-flex flex-1 shrink-0 items-center justify-center gap-1 rounded-full bg-primary px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-background transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              <span>Keranjang</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}