"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiCheck, FiLock, FiTruck, FiAlertCircle } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import {
  calculateCartTotals,
  formatINR,
  generateDemoOrderId,
} from "@/lib/utils";

const PAYMENT_METHODS = [
  { id: "UPI", label: "UPI (Simulated)", desc: "GPay, PhonePe, Paytm demo UI" },
  { id: "Credit Card", label: "Credit Card (Simulated)", desc: "Visa / Mastercard / Amex demo" },
  { id: "Debit Card", label: "Debit Card (Simulated)", desc: "Instant card simulation" },
  { id: "Net Banking", label: "Net Banking (Simulated)", desc: "All major Indian banks" },
  { id: "Wallet", label: "Digital Wallet (Simulated)", desc: "Quick wallet demo" },
  { id: "Cash on Delivery", label: "Cash on Delivery", desc: "Pay at doorstep (demo)" },
];

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);
  const [paymentState, setPaymentState] = useState("idle"); // idle | processing | success | failed
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [simulateFailure, setSimulateFailure] = useState(false);

  const items = useCartStore((s) => s.items);
  const coupon = useCartStore((s) => s.coupon);
  const deliveryMethod = useCartStore((s) => s.deliveryMethod);
  const setDeliveryMethod = useCartStore((s) => s.setDeliveryMethod);
  const clearCart = useCartStore((s) => s.clearCart);
  const user = useAuthStore((s) => s.user);
  const savedAddresses = useAuthStore((s) => s.addresses);
  const settings = useStoreData((s) => s.settings);
  const createOrder = useStoreData((s) => s.createOrder);
  const addToast = useUIStore((s) => s.addToast);

  const [contact, setContact] = useState({
    email: user?.email || "ananya.sharma@example.com",
    phone: user?.phone || "9820145678",
  });

  const [address, setAddress] = useState({
    fullName: savedAddresses?.[0]?.fullName || "Ananya Sharma",
    phone: savedAddresses?.[0]?.phone || "9820145678",
    pincode: savedAddresses?.[0]?.pincode || "400050",
    houseNo: savedAddresses?.[0]?.houseNo || "Flat 902, Sea Breeze Towers",
    street: savedAddresses?.[0]?.street || "Pali Hill Road",
    locality: savedAddresses?.[0]?.locality || "Bandra West",
    city: savedAddresses?.[0]?.city || "Mumbai",
    state: savedAddresses?.[0]?.state || "Maharashtra",
    country: "India",
  });

  const [paymentMethod, setPaymentMethod] = useState("UPI");

  useEffect(() => setMounted(true), []);

  const totals = calculateCartTotals(items, coupon, deliveryMethod, settings);

  const handlePlaceOrder = () => {
    setPaymentState("processing");
    setTimeout(() => {
      if (simulateFailure) {
        setPaymentState("failed");
        addToast("Simulated payment failed. You can retry anytime.", "error");
        return;
      }

      const orderId = generateDemoOrderId();
      const newOrder = createOrder({
        id: orderId,
        customerId: user?.id || "guest-demo",
        customerName: address.fullName,
        customerEmail: contact.email,
        customerPhone: contact.phone,
        status: paymentMethod === "Cash on Delivery" ? "Pending" : "Confirmed",
        paymentMethod: `${paymentMethod} (Simulated)`,
        paymentStatus:
          paymentMethod === "Cash on Delivery" ? "Pending (Demo)" : "Paid (Demo)",
        couponCode: coupon?.code || null,
        subtotal: totals.subtotal,
        discount: totals.couponDiscount,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
        address,
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          variant: i.variantLabel,
          sku: i.sku,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
        })),
      });

      setConfirmedOrder(newOrder);
      clearCart();
      setPaymentState("success");
      addToast(`Demo order ${orderId} confirmed!`);
    }, 1500);
  };

  if (!mounted) {
    return (
      <div className="container-luxury py-24 text-center text-sm text-taupe">
        Preparing checkout...
      </div>
    );
  }

  if (paymentState === "success" && confirmedOrder) {
    return (
      <div className="container-luxury py-20 max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-olive/15 text-olive">
          <FiCheck className="h-8 w-8" />
        </div>
        <p className="eyebrow mb-2 text-terracotta-dark">
          Demo Order Confirmed
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-3">
          Thank You, {confirmedOrder.customerName.split(" ")[0]}
        </h1>
        <p className="text-sm text-taupe mb-6">
          Your simulated order{" "}
          <span className="font-medium text-charcoal">{confirmedOrder.id}</span>{" "}
          has been saved locally in your browser. No real payment was charged.
        </p>

        <div className="border border-border bg-cream p-6 text-left text-xs space-y-2 mb-8">
          <div className="flex justify-between">
            <span className="text-taupe">Order Number</span>
            <span className="font-medium">{confirmedOrder.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-taupe">Payment Method</span>
            <span>{confirmedOrder.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-taupe">Total Amount</span>
            <span className="font-medium">{formatINR(confirmedOrder.total)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-taupe">Status</span>
            <span className="text-olive font-medium">{confirmedOrder.status}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/account" className="btn-primary">
            View in My Orders
          </Link>
          <Link href="/shop" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="font-serif text-4xl mb-4">Your bag is empty</h1>
        <p className="text-sm text-taupe mb-6">
          Add pieces to your bag before proceeding to checkout.
        </p>
        <Link href="/shop" className="btn-primary">
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container-luxury py-10 lg:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="eyebrow mb-1 text-terracotta-dark">
            Simulated Frontend Checkout
          </p>
          <h1 className="font-serif text-4xl text-charcoal">Checkout</h1>
        </div>
        <span className="inline-flex items-center gap-2 border border-border bg-beige/60 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-charcoal">
          <FiLock className="h-3.5 w-3.5" /> Demo Mode — No Real Charges
        </span>
      </div>

      {/* Stepper */}
      <div className="flex flex-wrap gap-3 sm:gap-6 mb-10 text-xs">
        {[
          { n: 1, label: "Contact" },
          { n: 2, label: "Delivery Address" },
          { n: 3, label: "Method" },
          { n: 4, label: "Payment (Demo)" },
        ].map((s) => (
          <button
            key={s.n}
            type="button"
            onClick={() => setStep(s.n)}
            className={`inline-flex items-center gap-2 pb-1.5 border-b-2 transition-colors ${
              step === s.n
                ? "border-charcoal text-charcoal font-medium"
                : step > s.n
                ? "border-terracotta text-terracotta-dark"
                : "border-transparent text-taupe"
            }`}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[10px]">
              {s.n}
            </span>
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Contact */}
          {step === 1 && (
            <div className="border border-border bg-cream p-7 space-y-5">
              <h2 className="font-serif text-2xl">1. Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-luxury">Email Address *</label>
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) =>
                      setContact({ ...contact, email: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Phone Number *</label>
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) =>
                      setContact({ ...contact, phone: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-primary"
              >
                Continue to Address
              </button>
            </div>
          )}

          {/* Step 2: Address */}
          {step === 2 && (
            <div className="border border-border bg-cream p-7 space-y-4">
              <h2 className="font-serif text-2xl">2. Delivery Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-luxury">Full Name *</label>
                  <input
                    value={address.fullName}
                    onChange={(e) =>
                      setAddress({ ...address, fullName: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">PIN Code *</label>
                  <input
                    maxLength={6}
                    value={address.pincode}
                    onChange={(e) =>
                      setAddress({ ...address, pincode: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="label-luxury">House / Flat / Building *</label>
                  <input
                    value={address.houseNo}
                    onChange={(e) =>
                      setAddress({ ...address, houseNo: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Street / Road *</label>
                  <input
                    value={address.street}
                    onChange={(e) =>
                      setAddress({ ...address, street: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">Locality / Landmark *</label>
                  <input
                    value={address.locality}
                    onChange={(e) =>
                      setAddress({ ...address, locality: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">City *</label>
                  <input
                    value={address.city}
                    onChange={(e) =>
                      setAddress({ ...address, city: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="label-luxury">State *</label>
                  <input
                    value={address.state}
                    onChange={(e) =>
                      setAddress({ ...address, state: e.target.value })
                    }
                    className="input-luxury"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-primary"
                >
                  Continue to Delivery
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Delivery Method */}
          {step === 3 && (
            <div className="border border-border bg-cream p-7 space-y-5">
              <h2 className="font-serif text-2xl">3. Delivery Method</h2>
              <div className="space-y-3">
                {[
                  {
                    id: "standard",
                    title: "Standard Insured Delivery",
                    desc: "Estimated 3–7 business days across India",
                    price:
                      totals.subtotal >= (settings.freeShippingThreshold || 1999)
                        ? "Free"
                        : formatINR(settings.standardShipping || 199),
                  },
                  {
                    id: "express",
                    title: "Express Priority Delivery",
                    desc: "Estimated 2–3 business days (metro cities)",
                    price: formatINR(settings.expressShipping || 499),
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start justify-between gap-4 border p-4 cursor-pointer transition-colors ${
                      deliveryMethod === opt.id
                        ? "border-charcoal bg-ivory"
                        : "border-border hover:border-sand"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="delivery"
                        checked={deliveryMethod === opt.id}
                        onChange={() => setDeliveryMethod(opt.id)}
                        className="mt-1 accent-charcoal"
                      />
                      <div>
                        <p className="text-sm font-medium text-charcoal flex items-center gap-2">
                          <FiTruck className="h-4 w-4 text-terracotta" />
                          {opt.title}
                        </p>
                        <p className="text-xs text-taupe mt-0.5">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-charcoal">
                      {opt.price}
                    </span>
                  </label>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-secondary"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="btn-primary"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Payment UI */}
          {step === 4 && (
            <div className="border border-border bg-cream p-7 space-y-5">
              <div>
                <h2 className="font-serif text-2xl">
                  4. Select Payment Method (Simulated)
                </h2>
                <p className="text-xs text-taupe mt-1">
                  This is a frontend-only payment simulation. No real gateway or
                  card data is processed.
                </p>
              </div>

              {paymentState === "failed" && (
                <div className="flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-xs text-red-800">
                  <FiAlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Simulated Payment Declined</p>
                    <p className="mt-0.5">
                      Toggle off failure simulation below and try again.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((pm) => (
                  <label
                    key={pm.id}
                    className={`border p-4 cursor-pointer transition-colors ${
                      paymentMethod === pm.id
                        ? "border-charcoal bg-ivory"
                        : "border-border hover:border-sand"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === pm.id}
                        onChange={() => setPaymentMethod(pm.id)}
                        className="mt-1 accent-charcoal"
                      />
                      <div>
                        <p className="text-xs font-medium text-charcoal">
                          {pm.label}
                        </p>
                        <p className="text-[11px] text-taupe mt-0.5">
                          {pm.desc}
                        </p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <label className="flex items-center gap-2 text-xs text-taupe bg-beige/50 px-3.5 py-2.5 border border-border cursor-pointer">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="accent-terracotta"
                />
                <span>Simulate payment failure state (for demo testing)</span>
              </label>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-secondary"
                  disabled={paymentState === "processing"}
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={paymentState === "processing"}
                  className="btn-primary flex-1"
                >
                  {paymentState === "processing"
                    ? "Processing Simulation..."
                    : `Place Demo Order · ${formatINR(totals.total)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="border border-border bg-cream p-6 lg:sticky lg:top-24 space-y-4">
            <h2 className="font-serif text-2xl">Order Summary</h2>
            <div className="max-h-72 overflow-y-auto space-y-3 pr-1 border-b border-border pb-4">
              {items.map((item) => (
                <div key={item.key} className="flex items-center gap-3 text-xs">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-12 object-cover bg-beige shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-charcoal truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-taupe">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-taupe">
                <span>Subtotal</span>
                <span className="text-charcoal">{formatINR(totals.subtotal)}</span>
              </div>
              {totals.couponDiscount > 0 && (
                <div className="flex justify-between text-olive">
                  <span>Discount ({coupon?.code})</span>
                  <span>-{formatINR(totals.couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-taupe">
                <span>Shipping ({deliveryMethod})</span>
                <span className="text-charcoal">
                  {totals.shipping === 0 ? "Free" : formatINR(totals.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-taupe">
                <span>GST ({totals.taxRate}% demo)</span>
                <span className="text-charcoal">{formatINR(totals.tax)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-medium text-charcoal">
                <span>Total</span>
                <span>{formatINR(totals.total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
