"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type WishlistItem = {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
};

type WishlistStore = {
  items: WishlistItem[];
  toggleItem: (item: WishlistItem) => void;
  removeItem: (productId: string) => void;
};

export const useWishlist = create<WishlistStore>()(
  persist(
    (set) => ({
      items: [],
      toggleItem: (item) =>
        set((state) => {
          const exists = state.items.some((row) => row.productId === item.productId);
          return {
            items: exists
              ? state.items.filter((row) => row.productId !== item.productId)
              : [...state.items, item],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((row) => row.productId !== productId) })),
    }),
    { name: "bagdooni-wishlist" },
  ),
);
