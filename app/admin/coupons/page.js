"use client";

import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import { formatINR } from "@/lib/utils";

export default function AdminCouponsPage() {
  const coupons = useStoreData((s) => s.coupons);
  const addCoupon = useStoreData((s) => s.addCoupon);
  const updateCoupon = useStoreData((s) => s.updateCoupon);
  const deleteCoupon = useStoreData((s) => s.deleteCoupon);
  const addToast = useUIStore((s) => s.addToast);

  const [form, setForm] = useState({
    code: "",
    description: "",
    type: "percentage",
    value: 10,
    minOrderAmount: 2000,
    maxDiscount: 2000,
    expiryDate: "2027-12-31",
    usageLimit: 100,
    isActive: true,
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    addCoupon({
      ...form,
      code: form.code.trim().toUpperCase(),
      value: Number(form.value),
      minOrderAmount: Number(form.minOrderAmount),
      maxDiscount: Number(form.maxDiscount),
    });
    setForm({ ...form, code: "", description: "" });
    addToast("Demo coupon created & active in cart!");
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-1 text-terracotta-dark">Promotions (Demo Rules)</p>
        <h1 className="font-serif text-4xl text-charcoal">
          Coupons ({coupons.length})
        </h1>
      </div>

      <form
        onSubmit={handleCreate}
        className="border border-border bg-ivory p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="label-luxury">Code *</label>
          <input
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            placeholder="AUTUMN15"
            className="input-luxury py-2 uppercase"
          />
        </div>
        <div>
          <label className="label-luxury">Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="input-luxury py-2"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed Amount (₹)</option>
            <option value="shipping">Free Shipping</option>
          </select>
        </div>
        <div>
          <label className="label-luxury">Value</label>
          <input
            type="number"
            value={form.value}
            onChange={(e) => setForm({ ...form, value: e.target.value })}
            className="input-luxury py-2"
          />
        </div>
        <div>
          <label className="label-luxury">Min Order (₹)</label>
          <input
            type="number"
            value={form.minOrderAmount}
            onChange={(e) =>
              setForm({ ...form, minOrderAmount: e.target.value })
            }
            className="input-luxury py-2"
          />
        </div>
        <div className="sm:col-span-2 lg:col-span-3">
          <label className="label-luxury">Description</label>
          <input
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Short demo rule summary"
            className="input-luxury py-2"
          />
        </div>
        <button type="submit" className="btn-primary py-2.5">
          <FiPlus className="h-4 w-4" /> Create
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="border border-border bg-ivory p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-lg font-semibold text-charcoal tracking-wider">
                  {c.code}
                </p>
                <p className="text-xs text-taupe mt-1">{c.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  updateCoupon(c.id, { isActive: !c.isActive });
                  addToast(`Coupon ${c.code} toggled.`);
                }}
                className={`px-2.5 py-1 text-[10px] uppercase tracking-wider ${
                  c.isActive
                    ? "bg-emerald-50 text-emerald-800"
                    : "bg-stone-200 text-stone-700"
                }`}
              >
                {c.isActive ? "Active" : "Inactive"}
              </button>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3 text-[11px] text-taupe">
              <span>
                Min: {formatINR(c.minOrderAmount)} · Used: {c.usedCount || 0}/
                {c.usageLimit}
              </span>
              <button
                type="button"
                onClick={() => {
                  deleteCoupon(c.id);
                  addToast("Coupon removed", "info");
                }}
                className="text-taupe hover:text-red-700"
              >
                <FiTrash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
