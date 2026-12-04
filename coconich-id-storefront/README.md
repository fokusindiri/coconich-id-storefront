# Coconich.id — E-Commerce Storefront

Website katalog dan storefront pemesanan WhatsApp untuk **Coconich.id** (Olahan Kelapa Muda & Dessert, Jakarta Barat).

## Tech Stack
- **Next.js 14 (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React**
- **Framer Motion**
- **LocalStorage + React Context** (Shopping Cart)

## Struktur Folder
- `src/config/business.ts` — Informasi bisnis, alamat, kontak, dan jam operasional.
- `src/config/branding.ts` — Identitas warna, tipografi, dan copy utama brand.
- `src/data/products.ts` — Data katalog produk, harga, kategori, dan varian.
- `src/context/CartContext.tsx` — Manajemen keranjang belanja persisten (tanpa hydration mismatch).
- `src/components/` — Komponen UI modular (Navbar, Footer, ProductCard, CartDrawer, CheckoutForm, dll).
- `src/app/` — Halaman App Router (`/`, `/produk`, `/produk/[slug]`, `/tentang-kami`, `/kontak`, `/keranjang`).

## Cara Menjalankan di Lokal (VS Code)
```powershell
npm install
npm run dev
```
Buka `http://localhost:3000`.

## Build Production & Deploy ke Vercel
```powershell
npm run build
```
Push repository ke GitHub dan import proyek ke **Vercel** (preset Next.js terdeteksi otomatis).
