"use client";

import React, { useState } from "react";
import { Send, AlertCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatRupiah } from "@/data/products";
import { buildWhatsAppCheckoutUrl } from "@/utils/whatsapp";

interface CheckoutFormProps {
  compact?: boolean;
}

export default function CheckoutForm({ compact = false }: CheckoutFormProps) {
  const { items, subtotal, closeDrawer } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Keranjang belanja masih kosong. Silakan pilih produk terlebih dahulu.");
      return;
    }

    if (!customerName.trim()) {
      setError("Nama pelanggan wajib diisi.");
      return;
    }

    if (!deliveryAddress.trim()) {
      setError("Alamat pengiriman wajib diisi.");
      return;
    }

    const whatsappUrl = buildWhatsAppCheckoutUrl(items, subtotal, {
      customerName,
      deliveryAddress,
      notes,
    });

    closeDrawer();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleCheckout} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label
          htmlFor={compact ? "drawer-customer-name" : "page-customer-name"}
          className="block text-xs font-semibold text-ink mb-1.5"
        >
          Nama Pelanggan <span className="text-red-600">*</span>
        </label>
        <input
          id={compact ? "drawer-customer-name" : "page-customer-name"}
          type="text"
          required
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Masukkan nama lengkap Anda"
          className="w-full rounded-xl border border-secondary/50 bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor={compact ? "drawer-delivery-address" : "page-delivery-address"}
          className="block text-xs font-semibold text-ink mb-1.5"
        >
          Alamat Pengiriman <span className="text-red-600">*</span>
        </label>
        <textarea
          id={compact ? "drawer-delivery-address" : "page-delivery-address"}
          required
          rows={compact ? 2 : 3}
          value={deliveryAddress}
          onChange={(e) => setDeliveryAddress(e.target.value)}
          placeholder="Masukkan alamat lengkap pengiriman (area Jakarta Barat / sekitarnya)"
          className="w-full rounded-xl border border-secondary/50 bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor={compact ? "drawer-notes" : "page-notes"}
          className="block text-xs font-semibold text-ink mb-1.5"
        >
          Catatan <span className="font-normal text-ink/50">(Opsional)</span>
        </label>
        <input
          id={compact ? "drawer-notes" : "page-notes"}
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Contoh: Kirim jam 13.00 / patokan rumah"
          className="w-full rounded-xl border border-secondary/50 bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-primary focus:outline-none"
        />
      </div>

      <div className="rounded-xl bg-cream p-3.5 border border-secondary/30">
        <div className="flex items-center justify-between text-sm">
          <span className="text-ink/75">Total Pembayaran</span>
          <span className="text-lg font-bold text-primary">
            {formatRupiah(subtotal)}
          </span>
        </div>
        <p className="mt-1 text-[11px] text-ink/60">
          Pesanan akan diteruskan otomatis ke WhatsApp resmi Coconich.id.
        </p>
      </div>

      <button
        type="submit"
        disabled={items.length === 0}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-background shadow-soft transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Send className="h-4 w-4" />
        <span>Checkout via WhatsApp</span>
      </button>
    </form>
  );
}
