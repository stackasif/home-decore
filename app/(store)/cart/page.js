"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiMinus, FiPlus, FiTrash2, FiTag, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import { calculateCartTotals, formatINR } from "@/lib/utils";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponMsg, setCouponMsg] = useState(null);

  const items = useCartStore((s) => s.items);
  const coupon = useCartStore((s) => s.coupon);
  const deliveryMethod = useCartStore((s) => s.deliveryMethod);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const coupons = useStoreData((s) => s.coupons);
  const settings = useStoreData((s) => s.settings);
  const addToast = useUIStore((s) => s.addToast);

  useEffect(() => setMounted(true), []);

  const totals = calculateCartTotals(items, coupon, deliveryMethod, settings);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === code && c.isActive);
    if (!found) {
      setCouponMsg({ ok: false, text: "Invalid or inactive demo coupon code." });
      return;
    }
    if (totals.subtotal < (found.minOrderAmount || 0)) {
      setCouponMsg({
        ok: false,
        text: `Minimum order of ${formatINR(found.minOrderAmount)} required for ${found.code}.`,
      });
      return;
    }
    applyCoupon(found);
    setCouponMsg({ ok: true, text: `${found.code} applied (demo discount).` });
    setCouponCode("");
    addToast(`Coupon ${found.code} applied!`);
  };

  if (!mounted) {
    return (
      <div className="container-luxury py-24 text-center text-sm text-taupe">
        Loading your shopping bag...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-luxury py-28 text-center">
        <FiShoppingBag className="mx-auto h-12 w-12 text-sand mb-5" />
        <p className="eyebrow mb-2">Shopping Bag</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
          Your bag is empty
        </h1>
        <p className="text-sm text-taupe max-w-md mx-auto mb-8">
          Discover curated ceramics, lighting, rugs, and wall art to bring
          quiet elegance to your home.
        </p>
        <Link href="/shop" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-luxury py-12 lg:py-16">
      <div className="mb-10">
        <p className="eyebrow mb-2">Shopping Bag</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
          Your Selected Pieces ({totals.itemCount})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
        {/* Items */}
        <div className="lg:col-span-8 space-y-5">
          {items.map((item) => (
            <div
              key={item.key}
              className="flex flex-col sm:flex-row gap-5 border border-border bg-cream p-5"
            >
              <Link
                href={`/product/${item.slug}`}
                className="h-32 w-full sm:w-28 shrink-0 overflow-hidden bg-beige"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-taupe">
                      {item.categoryName}
                    </p>
                    <Link
                      href={`/product/${item.slug}`}
                      className="font-serif text-2xl text-charcoal hover:text-terracotta-dark"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-taupe mt-1">
                      Variant: {item.variantLabel} · SKU: {item.sku}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label="Remove item"
                    className="p-1.5 text-taupe hover:text-red-700"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center border border-border bg-ivory">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      className="px-3 py-2 hover:bg-beige"
                    >
                      <FiMinus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="px-3 py-2 hover:bg-beige"
                    >
                      <FiPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-medium text-charcoal">
                      {formatINR(item.price * item.quantity)}
                    </p>
                    <p className="text-[11px] text-taupe">
                      {formatINR(item.price)} each
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Link href="/shop" className="btn-ghost inline-flex mt-4">
            Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4">
          <div className="border border-border bg-cream p-7 lg:sticky lg:top-24 space-y-5">
            <h2 className="font-serif text-2xl text-charcoal">Order Summary</h2>

            {/* Coupon */}
            <div className="border-y border-border py-5">
              <p className="label-luxury mb-2 flex items-center gap-1.5">
                <FiTag className="h-3 w-3" /> Demo Promo Code
              </p>
              {coupon ? (
                <div className="flex items-center justify-between bg-beige/60 px-3 py-2.5 text-xs">
                  <span className="font-medium text-olive">
                    {coupon.code} applied
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setCouponMsg(null);
                    }}
                    className="text-red-700 underline text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="WELCOME10"
                    className="input-luxury py-2 text-xs flex-1 uppercase"
                  />
                  <button
                    type="submit"
                    className="border border-charcoal px-4 text-[11px] uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponMsg && (
                <p
                  className={`mt-2 text-[11px] ${
                    couponMsg.ok ? "text-olive" : "text-red-700"
                  }`}
                >
                  {couponMsg.text}
                </p>
              )}
              <p className="mt-2.5 text-[10px] text-taupe">
                Try demo codes: WELCOME10, AURELIA15, FREESHIP
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-taupe">
                <span>Subtotal</span>
                <span className="text-charcoal">{formatINR(totals.subtotal)}</span>
              </div>
              {totals.productSavings > 0 && (
                <div className="flex justify-between text-olive">
                  <span>MRP Savings</span>
                  <span>-{formatINR(totals.productSavings)}</span>
                </div>
              )}
              {totals.couponDiscount > 0 && (
                <div className="flex justify-between text-olive">
                  <span>Coupon Discount</span>
                  <span>-{formatINR(totals.couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-taupe">
                <span>Standard Shipping</span>
                <span className="text-charcoal">
                  {totals.shipping === 0 ? "Free" : formatINR(totals.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-taupe">
                <span>Estimated GST ({totals.taxRate}% demo)</span>
                <span className="text-charcoal">{formatINR(totals.tax)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-4 text-base font-medium text-charcoal">
                <span>Total Payable</span>
                <span>{formatINR(totals.total)}</span>
              </div>
            </div>

            <Link href="/checkout" className="btn-primary w-full">
              Proceed to Checkout <FiArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-[10px] text-center text-taupe">
              Simulated checkout only. No real payment is processed.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
