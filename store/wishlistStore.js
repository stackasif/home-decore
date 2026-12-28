"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggleItem: (productId) => {
        const exists = get().items.includes(productId);
        if (exists) {
          set({ items: get().items.filter((id) => id !== productId) });
          return false;
        } else {
          set({ items: [...get().items, productId] });
          return true;
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((id) => id !== productId) });
      },

      hasItem: (productId) => get().items.includes(productId),
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "aurelia-wishlist-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
