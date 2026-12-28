"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiHeart, FiEye, FiShoppingBag } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { formatINR, getDiscountPercent } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useUIStore } from "@/store/uiStore";
import RatingStars from "@/components/ui/RatingStars";

export default function ProductCard({ product, layout = "grid" }) {
  const [mounted, setMounted] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const wishlistItems = useWishlistStore((s) => s.items);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const openCart = useUIStore((s) => s.openCart);
  const openQuickView = useUIStore((s) => s.openQuickView);
  const addToast = useUIStore((s) => s.addToast);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isWishlisted = mounted && wishlistItems.includes(product.id);
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const inStock = product.stock > 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inStock) return;
    addItem(product, product.variants?.[0] || null, 1);
    addToast(`${product.name} added to bag`);
    openCart();
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    addToast(
      added ? "Saved to your wishlist" : "Removed from wishlist",
      added ? "success" : "info"
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  if (layout === "list") {
    return (
      <article className="group grid grid-cols-1 sm:grid-cols-[240px_1fr] gap-6 border border-border bg-cream p-4 transition-colors hover:border-sand">
        <Link
          href={`/product/${product.slug}`}
          className="relative aspect-[4/5] sm:aspect-square overflow-hidden bg-beige"
        >
          <img
            src={product.images?.[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
          />
          {discount > 0 && (
            <span className="absolute left-3 top-3 bg-charcoal px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory">
              -{discount}%
            </span>
          )}
        </Link>
        <div className="flex flex-col justify-between py-1">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-taupe mb-1">
                  {product.categoryName}
                </p>
                <Link
                  href={`/product/${product.slug}`}
                  className="font-serif text-2xl text-charcoal hover:text-terracotta-dark transition-colors"
                >
                  {product.name}
                </Link>
              </div>
              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-label="Toggle wishlist"
                className="p-2 text-charcoal hover:text-terracotta transition-colors"
              >
                {isWishlisted ? (
                  <FaHeart className="h-4 w-4 text-terracotta" />
                ) : (
                  <FiHeart className="h-4 w-4" />
                )}
              </button>
            </div>
            <div className="mt-2">
              <RatingStars rating={product.rating} count={product.reviewCount} size="xs" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-taupe line-clamp-2 max-w-2xl">
              {product.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-taupe">
              <span>Material: {product.material}</span>
              <span>·</span>
              <span className={inStock ? "text-olive" : "text-red-700"}>
                {inStock ? `In Stock (${product.stock})` : "Out of Stock"}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/70">
            <div className="flex items-baseline gap-2.5">
              <span className="font-sans text-lg font-medium text-charcoal">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice > product.price && (
                <span className="text-xs text-taupe line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleQuickView}
                className="border border-border px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-charcoal hover:border-charcoal transition-colors"
              >
                Quick View
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!inStock}
                className="btn-primary py-2.5 px-5 text-[11px]"
              >
                <FiShoppingBag className="h-3.5 w-3.5" />
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images?.[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
          />
          {product.images?.[1] && (
            <img
              src={product.images[1]}
              alt=""
              loading="lazy"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-luxury group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="bg-charcoal px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory">
              -{discount}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-ivory/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-charcoal">
              New
            </span>
          )}
        </div>

        {/* Floating actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className="flex h-9 w-9 items-center justify-center bg-ivory/90 text-charcoal backdrop-blur-sm transition-colors hover:bg-charcoal hover:text-ivory"
          >
            {isWishlisted ? (
              <FaHeart className="h-3.5 w-3.5 text-terracotta" />
            ) : (
              <FiHeart className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center bg-ivory/90 text-charcoal opacity-0 translate-x-2 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 hover:bg-charcoal hover:text-ivory max-md:opacity-100 max-md:translate-x-0"
          >
            <FiEye className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Hover Add to Bag bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 ease-luxury group-hover:translate-y-0 max-md:hidden">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!inStock}
            className="flex w-full items-center justify-center gap-2 bg-charcoal/95 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-terracotta-dark disabled:opacity-60"
          >
            <FiShoppingBag className="h-3.5 w-3.5" />
            {inStock ? "Add to Bag" : "Out of Stock"}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] uppercase tracking-[0.16em] text-taupe truncate">
            {product.categoryName}
          </p>
          <RatingStars rating={product.rating} size="xs" />
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1 font-serif text-lg leading-snug text-charcoal transition-colors hover:text-terracotta-dark line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium text-charcoal">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice > product.price && (
              <span className="text-xs text-taupe line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>
          <span
            className={`text-[10px] uppercase tracking-[0.1em] ${
              inStock ? "text-olive" : "text-red-700"
            }`}
          >
            {inStock ? (product.stock <= 5 ? "Low stock" : "In stock") : "Sold out"}
          </span>
        </div>

        {/* Mobile Add button */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!inStock}
          className="mt-3 flex md:hidden w-full items-center justify-center gap-2 border border-charcoal py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
        >
          <FiShoppingBag className="h-3 w-3" />
          {inStock ? "Add to Bag" : "Out of Stock"}
        </button>
      </div>
    </motion.article>
  );
}
