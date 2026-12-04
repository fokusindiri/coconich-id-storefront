import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="font-serif text-5xl font-bold text-primary">404</span>
      <h1 className="mt-3 font-serif text-2xl font-bold text-ink">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-ink/70">
        Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-background hover:bg-primary-dark"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
