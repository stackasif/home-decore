"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useUIStore } from "@/store/uiStore";
import { useCartStore } from "@/store/cartStore";
import { useStoreData } from "@/store/storeDataStore";
import { calculateCartTotals, formatINR } from "@/lib/utils";

export default function CartDrawer() {
  const isCartOpen = useUIStore((s) => s.isCartOpen);
  const closeCart = useUIStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const coupon = useCartStore((s) => s.coupon);
  const deliveryMethod = useCartStore((s) => s.deliveryMethod);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const settings = useStoreData((s) => s.settings);

  const totals = calculateCartTotals(items, coupon, deliveryMethod, settings);

  useEffect(() => {
    if (isCartOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    const onKey = (e) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[110] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-charcoal/50 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl text-charcoal">
                  Your Bag
                </h2>
                <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                  {totals.itemCount} {totals.itemCount === 1 ? "piece" : "pieces"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="p-2 text-charcoal hover:text-terracotta-dark transition-colors"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping meter */}
            {items.length > 0 && (
              <div className="bg-beige/55 px-6 py-3 border-b border-border">
                <p className="text-[11px] text-charcoal">
                  {totals.freeShippingRemaining === 0
                    ? "You have unlocked complimentary standard shipping."
                    : `Add ${formatINR(totals.freeShippingRemaining)} more for complimentary shipping.`}
                </p>
                <div className="mt-2 h-1 w-full bg-sand/50 overflow-hidden">
                  <div
                    className="h-full bg-terracotta transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        (totals.subtotal / (settings.freeShippingThreshold || 1999)) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <FiShoppingBag className="h-10 w-10 text-sand mb-4" />
                  <p className="font-serif text-2xl text-charcoal mb-2">
                    Your bag is currently empty
                  </p>
                  <p className="text-xs text-taupe max-w-xs mb-6">
                    Explore curated ceramics, lighting, rugs, and timeless accents
                    for your home.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="btn-primary"
                  >
                    Start Exploring
                  </Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-4 border-b border-border/70 pb-5 last:border-0"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-beige"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeCart}
                              className="font-serif text-base text-charcoal hover:text-terracotta-dark line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-[11px] text-taupe mt-0.5 truncate">
                              {item.variantLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-taupe hover:text-red-700 transition-colors"
                          >
                            <FiTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-border bg-cream">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-charcoal hover:bg-beige"
                            >
                              <FiMinus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-charcoal hover:bg-beige"
                            >
                              <FiPlus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-sm font-medium text-charcoal">
                            {formatINR(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border bg-cream px-6 py-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-taupe">
                  <span>Subtotal</span>
                  <span className="text-sm font-medium text-charcoal">
                    {formatINR(totals.subtotal)}
                  </span>
                </div>
                {totals.couponDiscount > 0 && (
                  <div className="flex items-center justify-between text-xs text-olive">
                    <span>Coupon ({coupon?.code})</span>
                    <span>-{formatINR(totals.couponDiscount)}</span>
                  </div>
                )}
                <p className="text-[11px] text-taupe">
                  Taxes & shipping calculated at checkout (demo simulation).
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="btn-secondary py-3 text-[11px]"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="btn-primary py-3 text-[11px]"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
