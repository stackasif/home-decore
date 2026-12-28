"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      deliveryMethod: "standard",

      addItem: (product, variant = null, quantity = 1) => {
        const selectedVariant = variant || (product.variants && product.variants[0]) || null;
        const itemKey = selectedVariant
          ? `${product.id}__${selectedVariant.id}`
          : product.id;
        const unitPrice = selectedVariant ? selectedVariant.price : product.price;
        const maxStock = selectedVariant ? selectedVariant.stock : product.stock;
        const sku = selectedVariant ? selectedVariant.sku : product.sku;
        const variantLabel = selectedVariant ? selectedVariant.label : "Standard";

        const existing = get().items.find((i) => i.key === itemKey);

        if (existing) {
          const nextQty = Math.min(existing.quantity + quantity, maxStock || 99);
          set({
            items: get().items.map((i) =>
              i.key === itemKey ? { ...i, quantity: nextQty } : i
            ),
          });
        } else {
          set({
            items: [
              ...get().items,
              {
                key: itemKey,
                productId: product.id,
                slug: product.slug,
                name: product.name,
                categoryName: product.categoryName,
                variantId: selectedVariant?.id || null,
                variantLabel,
                sku,
                price: unitPrice,
                compareAtPrice: product.compareAtPrice || unitPrice,
                image: product.images?.[0] || "",
                maxStock: maxStock || 99,
                quantity: Math.min(quantity, maxStock || 99),
              },
            ],
          });
        }
      },

      removeItem: (key) => {
        set({ items: get().items.filter((i) => i.key !== key) });
      },

      updateQuantity: (key, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((i) => i.key !== key) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.key === key
              ? { ...i, quantity: Math.min(quantity, i.maxStock || 99) }
              : i
          ),
        });
      },

      applyCoupon: (couponObj) => set({ coupon: couponObj }),
      removeCoupon: () => set({ coupon: null }),
      setDeliveryMethod: (method) => set({ deliveryMethod: method }),
      clearCart: () => set({ items: [], coupon: null }),
    }),
    {
      name: "aurelia-cart-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        coupon: state.coupon,
        deliveryMethod: state.deliveryMethod,
      }),
    }
  )
);
