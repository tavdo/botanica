"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { CartItem, CustomCartItem, BouquetCartItem } from "@/types/database";
import { generateId } from "@/lib/utils";

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItemInput) => void;
  removeItem: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "botanica-cart";

type CartItemInput =
  | (Omit<BouquetCartItem, "quantity"> & { quantity?: number })
  | (Omit<CustomCartItem, "quantity" | "id"> & { quantity?: number });

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(loadCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveCart(items);
    }
  }, [items, hydrated]);

  const addItem = useCallback((item: CartItemInput) => {
      setItems((prev) => {
        if (item.type === "bouquet") {
          const existing = prev.findIndex(
            (i) => i.type === "bouquet" && i.bouquetId === item.bouquetId
          );
          if (existing >= 0) {
            const updated = [...prev];
            const existingItem = updated[existing] as BouquetCartItem;
            updated[existing] = {
              ...existingItem,
              quantity: existingItem.quantity + (item.quantity || 1),
            };
            return updated;
          }
        }

        if (item.type === "custom") {
          const newItem: CustomCartItem = {
            ...item,
            id: generateId(),
            quantity: item.quantity || 1,
          };
          return [...prev, newItem];
        }

        const newItem: BouquetCartItem = {
          ...item,
          quantity: item.quantity || 1,
        };

        return [...prev, newItem];
      });
  }, []);

  const removeItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateQuantity = useCallback((index: number, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((_, i) => i !== index));
      return;
    }
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce((sum, item) => {
    if (item.type === "bouquet") {
      return sum + item.price * item.quantity;
    }
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
