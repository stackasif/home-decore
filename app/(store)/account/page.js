"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiUser,
  FiPackage,
  FiMapPin,
  FiRefreshCw,
  FiLogOut,
  FiHeart,
  FiTrash2,
  FiPrinter,
  FiCheck,
} from "react-icons/fi";
import { useAuthStore } from "@/store/authStore";
import { useStoreData } from "@/store/storeDataStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useUIStore } from "@/store/uiStore";
import { formatINR, formatDate, STATUS_COLORS } from "@/lib/utils";

export default function AccountPage() {
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState("overview");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const addresses = useAuthStore((s) => s.addresses);
  const loginDemo = useAuthStore((s) => s.loginDemo);
  const logout = useAuthStore((s) => s.logout);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const addAddress = useAuthStore((s) => s.addAddress);
  const deleteAddress = useAuthStore((s) => s.deleteAddress);

  const orders = useStoreData((s) => s.orders);
  const returns = useStoreData((s) => s.returns);
  const addReturnRequest = useStoreData((s) => s.addReturnRequest);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const addToast = useUIStore((s) => s.addToast);

  const [profileForm, setProfileForm] = useState({
    name: "Ananya Sharma",
    email: "ananya.sharma@example.com",
    phone: "9820145678",
  });

  const [addrForm, setAddrForm] = useState({
    label: "Home",
    fullName: "",
    phone: "",
    pincode: "",
    houseNo: "",
    street: "",
    locality: "",
    city: "",
    state: "",
  });

  const [returnOrderId, setReturnOrderId] = useState("");
  const [returnReason, setReturnReason] = useState("");

  useEffect(() => {
    setMounted(true);
    if (user) {
      setProfileForm({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  if (!mounted) {
    return (
      <div className="container-luxury py-24 text-center text-sm text-taupe">
        Loading account...
      </div>
    );
  }

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    addToast("Profile updated locally (demo).");
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!addrForm.fullName || !addrForm.pincode || !addrForm.city) {
      addToast("Please fill in name, PIN code, and city.", "error");
      return;
    }
    addAddress({ ...addrForm, country: "India" });
    setAddrForm({
      label: "Home",
      fullName: "",
      phone: "",
      pincode: "",
      houseNo: "",
      street: "",
      locality: "",
      city: "",
      state: "",
    });
    addToast("Address saved locally.");
  };

  const handleReturnSubmit = (e) => {
    e.preventDefault();
    if (!returnOrderId || !returnReason.trim()) {
      addToast("Please select an order and enter a reason.", "error");
      return;
    }
    addReturnRequest({
      orderId: returnOrderId,
      customer: user?.name || "Ananya Sharma",
      product: "Order item",
      reason: returnReason.trim(),
    });
    setReturnOrderId("");
    setReturnReason("");
    addToast("Return request submitted (simulated).");
  };

  return (
    <div className="container-luxury py-12 lg:py-16">
      {/* Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="eyebrow mb-2 text-terracotta-dark">
            Customer Account (Simulated Demo)
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal">
            Welcome, {user?.name || "Guest"}
          </h1>
        </div>
        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => {
              logout();
              addToast("Signed out of demo account.", "info");
            }}
            className="btn-secondary py-2.5 px-5 text-[11px]"
          >
            <FiLogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                loginDemo();
                addToast("Signed in as demo customer Ananya Sharma.");
              }}
              className="btn-primary py-2.5 px-5 text-[11px]"
            >
              Quick Demo Sign In
            </button>
            <Link href="/login" className="btn-secondary py-2.5 px-5 text-[11px]">
              Login Page
            </Link>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
        {/* Sidebar */}
        <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
          {[
            { id: "overview", label: "Overview", icon: FiUser },
            { id: "orders", label: "My Orders", icon: FiPackage },
            { id: "addresses", label: "Addresses", icon: FiMapPin },
            { id: "returns", label: "Returns", icon: FiRefreshCw },
            { id: "profile", label: "Profile", icon: FiCheck },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex shrink-0 items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.14em] transition-colors text-left ${
                tab === id
                  ? "bg-charcoal text-ivory"
                  : "border border-border bg-cream text-charcoal hover:border-charcoal"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
          <Link
            href="/wishlist"
            className="inline-flex shrink-0 items-center gap-3 border border-border bg-cream px-4 py-3 text-xs uppercase tracking-[0.14em] text-charcoal hover:border-charcoal"
          >
            <FiHeart className="h-4 w-4" />
            Wishlist ({wishlistCount})
          </Link>
        </nav>

        {/* Content */}
        <div>
          {tab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="border border-border bg-cream p-6">
                  <p className="label-luxury mb-1">Total Orders</p>
                  <p className="font-serif text-4xl text-charcoal">
                    {orders.length}
                  </p>
                </div>
                <div className="border border-border bg-cream p-6">
                  <p className="label-luxury mb-1">Saved Addresses</p>
                  <p className="font-serif text-4xl text-charcoal">
                    {addresses.length}
                  </p>
                </div>
                <div className="border border-border bg-cream p-6">
                  <p className="label-luxury mb-1">Wishlist Pieces</p>
                  <p className="font-serif text-4xl text-charcoal">
                    {wishlistCount}
                  </p>
                </div>
              </div>

              <div className="border border-border bg-cream p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-serif text-2xl">Recent Orders</h2>
                  <button
                    type="button"
                    onClick={() => setTab("orders")}
                    className="btn-ghost text-[11px]"
                  >
                    View all
                  </button>
                </div>
                <div className="space-y-3">
                  {orders.slice(0, 3).map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-4 border border-border/80 bg-ivory p-4 text-xs"
                    >
                      <div>
                        <p className="font-medium text-charcoal">{order.id}</p>
                        <p className="text-taupe mt-0.5">
                          {formatDate(order.createdAt)} · {order.items?.length || 1} item(s)
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] font-medium ${
                          STATUS_COLORS[order.status] || "bg-beige text-charcoal"
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="font-medium">{formatINR(order.total)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="space-y-5">
              <h2 className="font-serif text-3xl text-charcoal">
                Order History & Tracking
              </h2>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-border bg-cream p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <p className="font-serif text-2xl text-charcoal">
                        {order.id}
                      </p>
                      <p className="text-xs text-taupe">
                        Placed {formatDate(order.createdAt)} ·{" "}
                        {order.paymentMethod}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 text-[10px] uppercase tracking-[0.14em] font-medium ${
                          STATUS_COLORS[order.status] || "bg-beige"
                        }`}
                      >
                        {order.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedOrder(order);
                          addToast(`Invoice preview opened for ${order.id}`);
                        }}
                        className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-[11px] hover:border-charcoal"
                      >
                        <FiPrinter className="h-3.5 w-3.5" /> Invoice
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {(order.items || []).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 text-xs">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-14 object-cover bg-beige"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-charcoal">{item.name}</p>
                          <p className="text-taupe">
                            {item.variant} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-medium">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border text-xs">
                    <div className="text-taupe">
                      {order.trackingNumber
                        ? `Tracking: ${order.trackingNumber} (${order.courier || "Courier"})`
                        : "Tracking will appear once dispatched."}
                    </div>
                    <p className="text-sm font-medium text-charcoal">
                      Total: {formatINR(order.total)}
                    </p>
                  </div>
                </div>
              ))}

              {selectedOrder && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center bg-charcoal/60 p-4">
                  <div className="w-full max-w-lg bg-ivory border border-border p-7 space-y-4">
                    <div className="flex items-start justify-between border-b border-border pb-4">
                      <div>
                        <p className="eyebrow">Demo Invoice</p>
                        <h3 className="font-serif text-3xl">{selectedOrder.id}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(null)}
                        className="text-xs uppercase underline"
                      >
                        Close
                      </button>
                    </div>
                    <div className="text-xs space-y-1 text-taupe">
                      <p className="text-charcoal font-medium">
                        Billed To: {selectedOrder.customerName}
                      </p>
                      <p>{selectedOrder.customerEmail}</p>
                      <p>
                        {selectedOrder.address?.houseNo},{" "}
                        {selectedOrder.address?.city}{" "}
                        {selectedOrder.address?.pincode}
                      </p>
                    </div>
                    <div className="border-y border-border py-3 text-xs space-y-1.5">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{formatINR(selectedOrder.subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Discount</span>
                        <span>-{formatINR(selectedOrder.discount || 0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST (Demo)</span>
                        <span>{formatINR(selectedOrder.tax || 0)}</span>
                      </div>
                      <div className="flex justify-between font-medium text-charcoal pt-2 border-t border-border">
                        <span>Total Paid (Simulated)</span>
                        <span>{formatINR(selectedOrder.total)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        window.print();
                      }}
                      className="btn-primary w-full py-2.5"
                    >
                      Print / Save PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="border border-border bg-cream p-6 relative"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase tracking-[0.16em] bg-beige px-2.5 py-1 text-charcoal">
                        {addr.label || "Home"}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          deleteAddress(addr.id);
                          addToast("Address removed", "info");
                        }}
                        aria-label="Delete address"
                        className="text-taupe hover:text-red-700"
                      >
                        <FiTrash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-medium text-sm text-charcoal">
                      {addr.fullName}
                    </p>
                    <p className="text-xs text-taupe mt-1 leading-relaxed">
                      {addr.houseNo}, {addr.street}, {addr.locality},{" "}
                      {addr.city}, {addr.state} — {addr.pincode}
                    </p>
                    <p className="text-xs text-taupe mt-2">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleAddAddress}
                className="border border-border bg-cream p-6 space-y-4"
              >
                <h3 className="font-serif text-2xl">Add New Address</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    placeholder="Full Name *"
                    value={addrForm.fullName}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, fullName: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                  <input
                    placeholder="Phone"
                    value={addrForm.phone}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, phone: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                  <input
                    placeholder="House / Flat / Building"
                    value={addrForm.houseNo}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, houseNo: e.target.value })
                    }
                    className="input-luxury py-2.5 sm:col-span-2"
                  />
                  <input
                    placeholder="Street / Locality"
                    value={addrForm.street}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, street: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                  <input
                    placeholder="PIN Code *"
                    maxLength={6}
                    value={addrForm.pincode}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, pincode: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                  <input
                    placeholder="City *"
                    value={addrForm.city}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, city: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                  <input
                    placeholder="State"
                    value={addrForm.state}
                    onChange={(e) =>
                      setAddrForm({ ...addrForm, state: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                </div>
                <button type="submit" className="btn-primary py-2.5">
                  Save Address
                </button>
              </form>
            </div>
          )}

          {tab === "returns" && (
            <div className="space-y-8">
              <form
                onSubmit={handleReturnSubmit}
                className="border border-border bg-cream p-6 space-y-4"
              >
                <h2 className="font-serif text-2xl">Request a Return (Demo)</h2>
                <select
                  value={returnOrderId}
                  onChange={(e) => setReturnOrderId(e.target.value)}
                  className="input-luxury py-2.5"
                >
                  <option value="">Select Order</option>
                  {orders.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.id} — {formatINR(o.total)} ({o.status})
                    </option>
                  ))}
                </select>
                <textarea
                  rows={3}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder="Describe the reason for return..."
                  className="input-luxury py-2.5"
                />
                <button type="submit" className="btn-primary py-2.5">
                  Submit Request
                </button>
              </form>

              <div className="space-y-3">
                <h3 className="font-serif text-2xl">Existing Requests</h3>
                {returns.map((ret) => (
                  <div
                    key={ret.id}
                    className="border border-border bg-cream p-5 flex flex-wrap justify-between gap-4 text-xs"
                  >
                    <div>
                      <p className="font-medium text-charcoal">
                        {ret.id} · Order {ret.orderId}
                      </p>
                      <p className="text-taupe mt-1">{ret.reason}</p>
                    </div>
                    <span className="bg-beige px-3 py-1 h-fit uppercase tracking-[0.12em] text-[10px]">
                      {ret.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "profile" && (
            <form
              onSubmit={handleSaveProfile}
              className="border border-border bg-cream p-7 space-y-5 max-w-xl"
            >
              <h2 className="font-serif text-3xl">Personal Information</h2>
              <div>
                <label className="label-luxury">Full Name</label>
                <input
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, name: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Email</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <div>
                <label className="label-luxury">Phone</label>
                <input
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value })
                  }
                  className="input-luxury"
                />
              </div>
              <button type="submit" className="btn-primary">
                Save Changes
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
