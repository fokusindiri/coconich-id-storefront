export type ProductCategory = "Jelly Kelapa" | "Puding Kelapa" | "Menu Lainnya";

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: ProductCategory;
  description: string;
  image: string;
  images: string[];
  variants?: string[];
  status: "Tersedia" | "Habis";
  featured: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Jelly Kelapa",
  "Puding Kelapa",
  "Menu Lainnya",
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-coconut-jelly-batok",
    name: "Coconut Jelly Batok",
    slug: "coconut-jelly-batok",
    price: 25000,
    category: "Jelly Kelapa",
    description:
      "Kreasi utama Coconich.id yang memadukan kesegaran air kelapa muda dengan tekstur jelly lembut, disajikan langsung di dalam batok kelapa asli untuk pengalaman menikmati dessert kelapa yang autentik dan menyegarkan.",
    image: "/images/jelly-batok-utama.jpg",
    images: [
      "/images/coconut-jelly-batok-mix-fruit.jpg",
      "/images/detail-coconut-jelly-batok-mix-fruit.jpg",
      
    ],
    status: "Tersedia",
    featured: true,
  },
  {
    id: "prod-coconut-jelly-batok-mix-fruit",
    name: "Coconut Jelly Batok Mix Fruit",
    slug: "coconut-jelly-batok-mix-fruit",
    price: 35000,
    category: "Jelly Kelapa",
    description:
      "Sajian Coconut Jelly di dalam batok kelapa asli yang dilengkapi dengan potongan aneka buah segar sebagai topping, menghadirkan kombinasi rasa manis-segar yang kaya dalam satu sajian.",
    image: "/images/coconut-jelly-batok-mix-fruit.jpg",
    images: [
      "/images/coconut-jelly-batok-mix-fruit.jpg",
      "/images/detail-coconut-jelly-batok-mix-fruit.jpg",
    ],
    status: "Tersedia",
    featured: true,
  },
  {
    id: "prod-coconut-jelly-cup",
    name: "Coconut Jelly Cup",
    slug: "coconut-jelly-cup",
    price: 16000,
    category: "Jelly Kelapa",
    description:
      "Kesegaran khas Jelly Kelapa Coconich.id dalam kemasan cup modern yang praktis dibawa dan dinikmati kapan saja sebagai teman santai maupun pelepas dahaga.",
    image: "/images/coconut-jelly-cup.jpg",
    images: ["/images/coconut-jelly-cup.jpg"],
    status: "Tersedia",
    featured: false,
  },
  {
    id: "prod-puding-kelapa",
    name: "Puding Kelapa",
    slug: "puding-kelapa",
    price: 18000,
    category: "Puding Kelapa",
    description:
      "Puding lembut berbahan dasar kelapa muda dengan sentuhan rasa buah pilihan yang menyegarkan. Tersedia dalam varian rasa Stroberi, Kiwi, dan Mangga.",
    image: "/images/puding-kelapa.jpg",
    images: ["/images/puding-kelapa.jpg"],
    variants: ["Stroberi", "Kiwi", "Mangga"],
    status: "Tersedia",
    featured: true,
  },
  {
    id: "prod-krisantemum-lemon-jelly",
    name: "Krisantemum Lemon Jelly",
    slug: "krisantemum-lemon-jelly",
    price: 18000,
    category: "Menu Lainnya",
    description:
      "Dessert jelly menyegarkan dengan perpaduan aroma bunga krisantemum yang menenangkan dan sentuhan segar lemon, cocok dinikmati dalam keadaan dingin.",
    image: "/images/krisantemum-lemon-jelly.jpg",
    images: ["/images/krisantemum-lemon-jelly.jpg"],
    status: "Tersedia",
    featured: false,
  },
 {
    id: "prod-taiwan-qq-ball-dessert",
    name: "Taiwan QQ Ball Dessert",
    slug: "taiwan-qq-ball-dessert",
    price: 28000,
    category: "Menu Lainnya",
    description:
      "Sajian dessert modern dengan tekstur kenyal khas Taiwan QQ Ball yang berpadu harmonis dengan kuah manis yang lembut dan menyegarkan.",
    image: "/images/taiwan-qq-ball-dessert.jpg",
    images: ["/images/taiwan-qq-ball-dessert.jpg"],
    status: "Tersedia",
    featured: false,
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}