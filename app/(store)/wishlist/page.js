"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiHeart, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import { useWishlistStore } from "@/store/wishlistStore";
import { useStoreData } from "@/store/storeDataStore";
import { useCartStore } from "@/store/cartStore";
import { useUIStore } from "@/store/uiStore";
import { formatINR } from "@/lib/utils";

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const wishlistIds = useWishlistStore((s) => s.items);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const products = useStoreData((s) => s.products);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useUIStore((s) => s.openCart);
  const addToast = useUIStore((s) => s.addToast);

  useEffect(() => setMounted(true), []);

  const savedProducts = mounted
    ? products.filter((p) => wishlistIds.includes(p.id))
    : [];

  if (!mounted) {
    return (
      <div className="container-luxury py-24 text-center text-sm text-taupe">
        Loading wishlist...
      </div>
    );
  }

  return (
    <div className="container-luxury py-12 lg:py-16">
      <div className="mb-10">
        <p className="eyebrow mb-2">Curated Saves</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
          Your Wishlist ({savedProducts.length})
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="border border-border bg-cream py-24 px-6 text-center">
          <FiHeart className="mx-auto h-10 w-10 text-sand mb-4" />
          <h2 className="font-serif text-3xl text-charcoal mb-3">
            No saved pieces yet
          </h2>
          <p className="text-xs text-taupe max-w-sm mx-auto mb-6">
            Tap the heart icon on any piece to curate your personal moodboard
            for later.
          </p>
          <Link href="/shop" className="btn-primary">
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <div
              key={product.id}
              className="border border-border bg-cream flex flex-col"
            >
              <Link
                href={`/product/${product.slug}`}
                className="relative aspect-[4/5] overflow-hidden bg-beige"
              >
                <img
                  src={product.images?.[0]}
                  alt={product.name}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </Link>
              <div className="p-4 flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-taupe">
                    {product.categoryName}
                  </p>
                  <Link
                    href={`/product/${product.slug}`}
                    className="mt-1 block font-serif text-xl text-charcoal hover:text-terracotta-dark line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm font-medium text-charcoal">
                    {formatINR(product.price)}
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    disabled={product.stock <= 0}
                    onClick={() => {
                      addItem(product, product.variants?.[0] || null, 1);
                      removeItem(product.id);
                      addToast("Moved to your bag");
                      openCart();
                    }}
                    className="btn-primary flex-1 py-2.5 text-[10px]"
                  >
                    <FiShoppingBag className="h-3.5 w-3.5" />
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      removeItem(product.id);
                      addToast("Removed from wishlist", "info");
                    }}
                    aria-label="Remove"
                    className="border border-border px-3 hover:border-red-700 hover:text-red-700 transition-colors"
                  >
                    <FiTrash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
