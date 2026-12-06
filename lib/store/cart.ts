"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  productId: string;
  variantId?: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantId?: string) => void;
  setQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clear: () => void;
};

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (row) => row.productId === item.productId && row.variantId === item.variantId,
          );
          if (existing) {
            return {
              items: state.items.map((row) =>
                row.productId === item.productId && row.variantId === item.variantId
                  ? { ...row, quantity: row.quantity + item.quantity }
                  : row,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter(
            (row) => !(row.productId === productId && row.variantId === variantId),
          ),
        })),
      setQuantity: (productId, quantity, variantId) =>
        set((state) => ({
          items: state.items
            .map((row) =>
              row.productId === productId && row.variantId === variantId
                ? { ...row, quantity: Math.max(1, quantity) }
                : row,
            )
            .filter((row) => row.quantity > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "bagdooni-cart" },
  ),
);
