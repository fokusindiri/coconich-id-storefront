"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Product } from "@/data/products";

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  variant?: string;
  quantity: number;
}

export interface AddedToastPayload {
  id: number;
  name: string;
  image: string;
  price: number;
  variant?: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isHydrated: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addedToast: AddedToastPayload | null;
  dismissToast: () => void;
  addToCart: (product: Product, quantity?: number, variant?: string) => void;
  increaseQuantity: (key: string) => void;
  decreaseQuantity: (key: string) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const STORAGE_KEY = "coconich_cart_v1";

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [addedToast, setAddedToast] = useState<AddedToastPayload | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (!addedToast) return;
    const timer = window.setTimeout(() => {
      setAddedToast(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [addedToast]);

  const openDrawer = useCallback(() => {
    setAddedToast(null);
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setAddedToast(null), []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, variant?: string) => {
      const selectedVariant =
        variant ||
        (product.variants && product.variants.length > 0
          ? product.variants[0]
          : undefined);
      const itemKey = selectedVariant
        ? `${product.id}::${selectedVariant}`
        : product.id;

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === itemKey);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            key: itemKey,
            productId: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.image,
            variant: selectedVariant,
            quantity,
          },
        ];
      });

      setAddedToast({
        id: Date.now(),
        name: product.name,
        image: product.image,
        price: product.price,
        variant: selectedVariant,
        quantity,
      });
    },
    []
  );

  const increaseQuantity = useCallback((key: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }, []);

  const decreaseQuantity = useCallback((key: string) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addedToast,
      dismissToast,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    }),
    [
      items,
      isHydrated,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addedToast,
      dismissToast,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}