"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const DEMO_USER = {
  id: "cust-1",
  name: "Ananya Sharma",
  email: "ananya.sharma@example.com",
  phone: "9820145678",
  role: "customer",
  joinedAt: "2026-02-14",
};

const DEMO_ADDRESSES = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Ananya Sharma",
    phone: "9820145678",
    pincode: "400050",
    houseNo: "Flat 902, Sea Breeze Towers",
    street: "Pali Hill Road",
    locality: "Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    isDefault: true,
  },
];

export const useAuthStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      addresses: DEMO_ADDRESSES,
      recentlyViewed: [],
      recentSearches: ["Linen canvas", "Ceramic vase", "Wool rug", "Table lamp"],

      loginDemo: (overrides = {}) => {
        set({
          isAuthenticated: true,
          user: { ...DEMO_USER, ...overrides },
        });
      },

      registerDemo: ({ name, email, phone }) => {
        set({
          isAuthenticated: true,
          user: {
            id: `cust-${Date.now()}`,
            name,
            email,
            phone,
            role: "customer",
            joinedAt: new Date().toISOString().split("T")[0],
          },
        });
      },

      logout: () => set({ isAuthenticated: false, user: null }),

      updateProfile: (updates) => {
        const current = get().user || DEMO_USER;
        set({ user: { ...current, ...updates } });
      },

      addAddress: (address) => {
        const newAddr = {
          ...address,
          id: `addr-${Date.now()}`,
          isDefault: get().addresses.length === 0,
        };
        set({ addresses: [...get().addresses, newAddr] });
      },

      updateAddress: (id, updates) => {
        set({
          addresses: get().addresses.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
        });
      },

      deleteAddress: (id) => {
        set({ addresses: get().addresses.filter((a) => a.id !== id) });
      },

      addRecentlyViewed: (productId) => {
        const filtered = get().recentlyViewed.filter((id) => id !== productId);
        set({ recentlyViewed: [productId, ...filtered].slice(0, 8) });
      },

      addRecentSearch: (term) => {
        const clean = term.trim();
        if (!clean) return;
        const filtered = get().recentSearches.filter(
          (t) => t.toLowerCase() !== clean.toLowerCase()
        );
        set({ recentSearches: [clean, ...filtered].slice(0, 6) });
      },

      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: "aurelia-auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
