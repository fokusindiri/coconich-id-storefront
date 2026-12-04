"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, PRODUCT_CATEGORIES, ProductCategory } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const kategoriParam = searchParams.get("kategori");

  const [activeCategory, setActiveCategory] = useState<"Semua" | ProductCategory>("Semua");

  useEffect(() => {
    if (
      kategoriParam &&
      PRODUCT_CATEGORIES.includes(kategoriParam as ProductCategory)
    ) {
      setActiveCategory(kategoriParam as ProductCategory);
    }
  }, [kategoriParam]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Semua") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const tabs: Array<"Semua" | ProductCategory> = ["Semua", ...PRODUCT_CATEGORIES];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter kategori produk"
        className="flex flex-wrap items-center gap-2.5"
      >
        {tabs.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-primary text-background shadow-soft"
                  : "border border-secondary/45 bg-cream text-ink/80 hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-2 items-stretch gap-3 sm:gap-6 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
