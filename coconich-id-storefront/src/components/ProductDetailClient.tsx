"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plus, Minus, ShoppingBag, Check } from "lucide-react";
import { Product, formatRupiah } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(
    product.variants && product.variants.length > 0 ? product.variants[0] : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddToCart = () => {
    if (product.status !== "Tersedia") return;
    addToCart(product, quantity, selectedVariant);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/produk"
          className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Katalog Produk</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-secondary/40 bg-cream shadow-soft">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 transition ${
                      selectedImage === img
                        ? "border-primary"
                        : "border-secondary/30 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} tampilan ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-secondary-soft px-3.5 py-1 text-xs font-semibold text-primary">
                {product.category}
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
                {product.status}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold text-ink sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 text-2xl font-bold text-primary">
              {formatRupiah(product.price)}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-ink/80 sm:text-base">
              {product.description}
            </p>

            {product.variants && product.variants.length > 0 && (
              <div className="mt-7 border-t border-secondary/25 pt-6">
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink/70">
                  Pilih Varian Rasa
                </span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                          active
                            ? "bg-primary text-background shadow-soft"
                            : "border border-secondary/50 bg-cream text-ink hover:border-primary"
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-7 border-t border-secondary/25 pt-6">
              <span className="block text-xs font-semibold uppercase tracking-wider text-ink/70">
                Jumlah Pesanan
              </span>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-full border border-secondary/50 bg-cream px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-primary hover:bg-background"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[40px] text-center text-sm font-bold text-ink">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Tambah jumlah"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-primary hover:bg-background"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={product.status !== "Tersedia"}
                  className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-background shadow-soft transition hover:bg-primary-dark disabled:opacity-50"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Ditambahkan ke Keranjang</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>
                        Tambah ke Keranjang • {formatRupiah(product.price * quantity)}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-secondary/30 pt-12">
            <h2 className="font-serif text-2xl font-bold text-primary">
              Menu Lainnya dari Coconich.id
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/produk/${item.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-secondary/30 bg-cream/60 p-3.5 transition hover:border-primary hover:bg-background"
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
                  <div>
                    <span className="text-[11px] font-medium text-primary/70">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base font-bold text-ink group-hover:text-primary">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-primary">
                      {formatRupiah(item.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
