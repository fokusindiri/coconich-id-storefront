import { BUSINESS_INFO } from "@/config/business";
import { CartItem } from "@/context/CartContext";
import { formatRupiah } from "@/data/products";

export interface CheckoutCustomerInfo {
  customerName: string;
  deliveryAddress: string;
  notes?: string;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  subtotal: number,
  info: CheckoutCustomerInfo
): string {
  const orderLines = items
    .map((item, idx) => {
      const itemTitle = item.variant ? `${item.name} (${item.variant})` : item.name;
      const itemSubtotal = item.price * item.quantity;
      return `${idx + 1}. ${itemTitle}
   Jumlah: ${item.quantity}x
   Harga satuan: ${formatRupiah(item.price)}
   Subtotal: ${formatRupiah(itemSubtotal)}`;
    })
    .join("\n");

  const cleanNotes = info.notes && info.notes.trim().length > 0 ? info.notes.trim() : "-";

  return `Halo Coconich.id! Saya ingin melakukan pemesanan.

Nama: ${info.customerName.trim()}
Pesanan:
${orderLines}

Total: ${formatRupiah(subtotal)}
Alamat: ${info.deliveryAddress.trim()}
Catatan: ${cleanNotes}

Terima kasih!`;
}

export function buildWhatsAppCheckoutUrl(
  items: CartItem[],
  subtotal: number,
  info: CheckoutCustomerInfo
): string {
  const message = buildWhatsAppOrderMessage(items, subtotal, info);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
