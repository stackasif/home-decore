"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiMinus, FiPlus, FiHeart, FiShoppingBag } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useUIStore } from "@/store/uiStore";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatINR, getDiscountPercent } from "@/lib/utils";
import RatingStars from "@/components/ui/RatingStars";

export default function QuickViewModal() {
  const product = useUIStore((s) => s.quickViewProduct);
  const closeQuickView = useUIStore((s) => s.closeQuickView);
  const openCart = useUIStore((s) => s.openCart);
  const addToast = useUIStore((s) => s.addToast);
  const addItem = useCartStore((s) => s.addItem);
  const wishlistItems = useWishlistStore((s) => s.items);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0] || null);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeQuickView();
    };
    if (product) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, closeQuickView]);

  const activePrice = selectedVariant?.price ?? product?.price ?? 0;
  const activeStock = selectedVariant?.stock ?? product?.stock ?? 0;
  const activeSku = selectedVariant?.sku ?? product?.sku ?? "";
  const isWishlisted = product ? wishlistItems.includes(product.id) : false;
  const discount = product
    ? getDiscountPercent(activePrice, product.compareAtPrice)
    : 0;

  const handleAdd = () => {
    if (!product || activeStock <= 0) return;
    addItem(product, selectedVariant, quantity);
    addToast(`${product.name} added to bag`);
    closeQuickView();
    openCart();
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="absolute inset-0 bg-charcoal/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid w-full max-w-4xl max-h-[90vh] overflow-y-auto grid-cols-1 md:grid-cols-2 bg-ivory border border-border shadow-elevated"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center bg-ivory/90 text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
            >
              <FiX className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[480px] bg-beige overflow-hidden">
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              {discount > 0 && (
                <span className="absolute left-4 top-4 bg-charcoal px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory">
                  Save {discount}%
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="eyebrow mb-2">{product.categoryName}</p>
                <h2 className="font-serif text-3xl text-charcoal leading-tight">
                  {product.name}
                </h2>
                <div className="mt-2.5 flex items-center gap-3">
                  <RatingStars rating={product.rating} count={product.reviewCount} />
                  <span className="text-[11px] text-taupe">SKU: {activeSku}</span>
                </div>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl font-medium text-charcoal">
                    {formatINR(activePrice)}
                  </span>
                  {product.compareAtPrice > activePrice && (
                    <span className="text-sm text-taupe line-through">
                      {formatINR(product.compareAtPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-taupe">
                  {product.description}
                </p>

                {product.variants?.length > 1 && (
                  <div className="mt-5">
                    <p className="label-luxury mb-2">Select Variant</p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((v) => {
                        const active = selectedVariant?.id === v.id;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setSelectedVariant(v)}
                            className={`border px-3 py-2 text-xs transition-colors ${
                              active
                                ? "border-charcoal bg-charcoal text-ivory"
                                : "border-border bg-cream text-charcoal hover:border-charcoal"
                            }`}
                          >
                            {v.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex items-center gap-4 text-xs text-taupe">
                  <span>Material: {product.material}</span>
                  <span>·</span>
                  <span className={activeStock > 0 ? "text-olive" : "text-red-700"}>
                    {activeStock > 0 ? `${activeStock} available` : "Out of stock"}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-border pt-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-border bg-cream">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-3 text-charcoal hover:bg-beige transition-colors"
                    >
                      <FiMinus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm">{quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(activeStock || 10, q + 1))
                      }
                      aria-label="Increase quantity"
                      className="p-3 text-charcoal hover:bg-beige transition-colors"
                    >
                      <FiPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    disabled={activeStock <= 0}
                    className="btn-primary flex-1 py-3"
                  >
                    <FiShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const added = toggleWishlist(product.id);
                      addToast(
                        added ? "Saved to wishlist" : "Removed from wishlist",
                        added ? "success" : "info"
                      );
                    }}
                    aria-label="Toggle wishlist"
                    className="flex h-[46px] w-[46px] items-center justify-center border border-border bg-cream hover:border-charcoal transition-colors"
                  >
                    {isWishlisted ? (
                      <FaHeart className="h-4 w-4 text-terracotta" />
                    ) : (
                      <FiHeart className="h-4 w-4 text-charcoal" />
                    )}
                  </button>
                </div>

                <Link
                  href={`/product/${product.slug}`}
                  onClick={closeQuickView}
                  className="block w-full py-2 text-center text-[11px] uppercase tracking-[0.16em] text-charcoal underline decoration-sand underline-offset-4 hover:text-terracotta-dark"
                >
                  View Full Product Details
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
