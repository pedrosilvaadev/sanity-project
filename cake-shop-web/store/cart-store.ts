"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

type CartState = {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id);
          const maxAllowed = Math.max(product.stock, 0);

          if (existingItem) {
            const nextQuantity = Math.min(existingItem.quantity + quantity, maxAllowed);
            return {
              items: state.items.map((item) =>
                item.id === product.id ? { ...item, quantity: nextQuantity } : item
              )
            };
          }

          if (maxAllowed === 0) {
            return state;
          }

          return {
            items: [
              ...state.items,
              {
                id: product.id,
                name: product.name,
                slug: product.slug,
                image: product.images[0] ?? null,
                price: product.price,
                stock: product.stock,
                quantity: Math.min(quantity, maxAllowed)
              }
            ]
          };
        });
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId)
        }));
      },
      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items
            .map((item) => {
              if (item.id !== productId) return item;
              const clamped = Math.min(Math.max(quantity, 0), item.stock);
              return { ...item, quantity: clamped };
            })
            .filter((item) => item.quantity > 0)
        }));
      },
      clearCart: () => set({ items: [] }),
      getTotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    }),
    {
      name: "cake-cart",
      storage: createJSONStorage(() => localStorage)
    }
  )
);
