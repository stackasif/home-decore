"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { INITIAL_PRODUCTS } from "@/data/products";
import { CATEGORIES as INITIAL_CATEGORIES } from "@/data/categories";
import { INITIAL_ORDERS } from "@/data/orders";
import { INITIAL_CUSTOMERS } from "@/data/customers";
import { INITIAL_COUPONS } from "@/data/coupons";
import { INITIAL_REVIEWS } from "@/data/reviews";
import {
  INITIAL_MESSAGES,
  INITIAL_RETURNS,
  INITIAL_SUBSCRIBERS,
} from "@/data/dashboard";
import { INITIAL_HOMEPAGE_CONTENT, INITIAL_SETTINGS } from "@/data/settings";
import { slugify } from "@/lib/utils";

export const useStoreData = create(
  persist(
    (set, get) => ({
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      orders: INITIAL_ORDERS,
      customers: INITIAL_CUSTOMERS,
      coupons: INITIAL_COUPONS,
      reviews: INITIAL_REVIEWS,
      messages: INITIAL_MESSAGES,
      returns: INITIAL_RETURNS,
      subscribers: INITIAL_SUBSCRIBERS,
      homepage: INITIAL_HOMEPAGE_CONTENT,
      settings: INITIAL_SETTINGS,

      // Products CRUD
      addProduct: (data) => {
        const cat = get().categories.find((c) => c.slug === data.categorySlug);
        const id = `prod-${Date.now()}`;
        const newProduct = {
          id,
          slug: slugify(data.name) + "-" + id.slice(-4),
          categoryName: cat ? cat.name : "Home Decor",
          rating: 4.8,
          reviewCount: 0,
          collections: data.collections || ["warm-neutrals"],
          rooms: data.rooms || ["living-room"],
          tags: data.tags || [data.subcategory?.toLowerCase() || "decor"],
          colors: data.colors || [{ name: "Warm Ivory", hex: "#E9E1D5" }],
          sizes: data.sizes || ["Standard"],
          images:
            data.images && data.images.length > 0
              ? data.images
              : [
                  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
                ],
          variants: data.variants || [
            {
              id: `v-${Date.now()}`,
              label: "Standard",
              color: "Warm Ivory",
              size: "Standard",
              sku: data.sku,
              price: Number(data.price),
              stock: Number(data.stock),
            },
          ],
          highlights: data.highlights || [
            "Curated small-batch craftsmanship",
            "Quality inspected prior to dispatch",
          ],
          careInstructions:
            data.careInstructions || "Dust gently with a dry soft microfiber cloth.",
          createdAt: new Date().toISOString().split("T")[0],
          ...data,
          price: Number(data.price),
          compareAtPrice: Number(data.compareAtPrice || data.price),
          stock: Number(data.stock),
        };
        set({ products: [newProduct, ...get().products] });
        return newProduct;
      },

      updateProduct: (id, updates) => {
        const cat = updates.categorySlug
          ? get().categories.find((c) => c.slug === updates.categorySlug)
          : null;
        set({
          products: get().products.map((p) =>
            p.id === id
              ? {
                  ...p,
                  ...updates,
                  ...(cat ? { categoryName: cat.name } : {}),
                  price: updates.price !== undefined ? Number(updates.price) : p.price,
                  compareAtPrice:
                    updates.compareAtPrice !== undefined
                      ? Number(updates.compareAtPrice)
                      : p.compareAtPrice,
                  stock: updates.stock !== undefined ? Number(updates.stock) : p.stock,
                }
              : p
          ),
        });
      },

      deleteProduct: (id) => {
        set({ products: get().products.filter((p) => p.id !== id) });
      },

      // Categories CRUD
      addCategory: (data) => {
        const newCat = {
          id: `cat-${Date.now()}`,
          slug: slugify(data.name),
          shortName: data.shortName || data.name,
          subcategories: data.subcategories || [],
          image:
            data.image ||
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
          banner:
            data.banner ||
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
          featured: Boolean(data.featured),
          order: get().categories.length + 1,
          ...data,
        };
        set({ categories: [...get().categories, newCat] });
      },

      updateCategory: (id, updates) => {
        set({
          categories: get().categories.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        });
      },

      deleteCategory: (id) => {
        set({ categories: get().categories.filter((c) => c.id !== id) });
      },

      // Orders CRUD
      createOrder: (order) => {
        const newOrder = {
          ...order,
          createdAt: new Date().toISOString().split("T")[0],
          trackingNumber: "",
          courier: "",
        };
        set({ orders: [newOrder, ...get().orders] });
        return newOrder;
      },

      updateOrder: (orderId, updates) => {
        set({
          orders: get().orders.map((o) =>
            o.id === orderId ? { ...o, ...updates } : o
          ),
        });
      },

      // Customers
      toggleCustomerStatus: (customerId) => {
        set({
          customers: get().customers.map((c) =>
            c.id === customerId
              ? { ...c, status: c.status === "active" ? "blocked" : "active" }
              : c
          ),
        });
      },

      // Coupons CRUD
      addCoupon: (coupon) => {
        set({
          coupons: [
            {
              id: `cpn-${Date.now()}`,
              usedCount: 0,
              perCustomerLimit: 1,
              scope: "All Products",
              ...coupon,
            },
            ...get().coupons,
          ],
        });
      },

      updateCoupon: (id, updates) => {
        set({
          coupons: get().coupons.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        });
      },

      deleteCoupon: (id) => {
        set({ coupons: get().coupons.filter((c) => c.id !== id) });
      },

      // Reviews
      addReview: (review) => {
        set({
          reviews: [
            {
              id: `rev-${Date.now()}`,
              date: new Date().toISOString().split("T")[0],
              verified: true,
              status: "approved",
              ...review,
            },
            ...get().reviews,
          ],
        });
      },

      updateReviewStatus: (id, status) => {
        set({
          reviews: get().reviews.map((r) =>
            r.id === id ? { ...r, status } : r
          ),
        });
      },

      deleteReview: (id) => {
        set({ reviews: get().reviews.filter((r) => r.id !== id) });
      },

      // Messages, Returns & Subscribers
      addMessage: (msg) => {
        set({
          messages: [
            {
              id: `msg-${Date.now()}`,
              date: new Date().toISOString().split("T")[0],
              status: "open",
              ...msg,
            },
            ...get().messages,
          ],
        });
      },

      updateMessageStatus: (id, status) => {
        set({
          messages: get().messages.map((m) =>
            m.id === id ? { ...m, status } : m
          ),
        });
      },

      addReturnRequest: (ret) => {
        set({
          returns: [
            {
              id: `RET-${Math.floor(1000 + Math.random() * 9000)}`,
              date: new Date().toISOString().split("T")[0],
              status: "Pending Review",
              ...ret,
            },
            ...get().returns,
          ],
        });
      },

      updateReturnStatus: (id, status) => {
        set({
          returns: get().returns.map((r) =>
            r.id === id ? { ...r, status } : r
          ),
        });
      },

      addSubscriber: (email, source = "Website") => {
        const clean = email.trim().toLowerCase();
        const exists = get().subscribers.some(
          (s) => s.email.toLowerCase() === clean
        );
        if (exists) return false;
        set({
          subscribers: [
            {
              email: clean,
              joinedAt: new Date().toISOString().split("T")[0],
              source,
            },
            ...get().subscribers,
          ],
        });
        return true;
      },

      // Homepage CMS & Settings
      updateHomepage: (section, updates) => {
        set({
          homepage: {
            ...get().homepage,
            [section]:
              Array.isArray(updates)
                ? updates
                : { ...get().homepage[section], ...updates },
          },
        });
      },

      updateSettings: (updates) => {
        set({ settings: { ...get().settings, ...updates } });
      },

      resetDemoData: () => {
        set({
          products: INITIAL_PRODUCTS,
          categories: INITIAL_CATEGORIES,
          orders: INITIAL_ORDERS,
          customers: INITIAL_CUSTOMERS,
          coupons: INITIAL_COUPONS,
          reviews: INITIAL_REVIEWS,
          messages: INITIAL_MESSAGES,
          returns: INITIAL_RETURNS,
          subscribers: INITIAL_SUBSCRIBERS,
          homepage: INITIAL_HOMEPAGE_CONTENT,
          settings: INITIAL_SETTINGS,
        });
      },
    }),
    {
      name: "aurelia-store-data-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
