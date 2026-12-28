"use client";

import { useState } from "react";
import { FiCheck, FiRefreshCw } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";

export default function AdminSettingsPage() {
  const settings = useStoreData((s) => s.settings);
  const messages = useStoreData((s) => s.messages);
  const returns = useStoreData((s) => s.returns);
  const subscribers = useStoreData((s) => s.subscribers);
  const updateSettings = useStoreData((s) => s.updateSettings);
  const updateMessageStatus = useStoreData((s) => s.updateMessageStatus);
  const updateReturnStatus = useStoreData((s) => s.updateReturnStatus);
  const resetDemoData = useStoreData((s) => s.resetDemoData);
  const addToast = useUIStore((s) => s.addToast);

  const [form, setForm] = useState(settings);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      freeShippingThreshold: Number(form.freeShippingThreshold),
      standardShipping: Number(form.standardShipping),
      expressShipping: Number(form.expressShipping),
      taxRate: Number(form.taxRate),
    });
    addToast("Store settings saved locally!");
  };

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1 text-terracotta-dark">Configuration & Support</p>
          <h1 className="font-serif text-4xl text-charcoal">
            Settings, Inbox & Subscribers
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            resetDemoData();
            addToast("All demo data reset to defaults.", "info");
          }}
          className="btn-secondary py-2 text-[11px]"
        >
          <FiRefreshCw className="h-3.5 w-3.5" /> Reset Demo Data
        </button>
      </div>

      {/* Store Settings */}
      <form
        onSubmit={handleSave}
        className="border border-border bg-ivory p-6 space-y-5"
      >
        <h2 className="font-serif text-2xl">Store, Shipping & Tax (Demo)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="label-luxury">Brand Name</label>
            <input
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="input-luxury py-2.5"
            />
          </div>
          <div>
            <label className="label-luxury">Contact Email</label>
            <input
              value={form.contactEmail}
              onChange={(e) =>
                setForm({ ...form, contactEmail: e.target.value })
              }
              className="input-luxury py-2.5"
            />
          </div>
          <div>
            <label className="label-luxury">Phone</label>
            <input
              value={form.contactPhone}
              onChange={(e) =>
                setForm({ ...form, contactPhone: e.target.value })
              }
              className="input-luxury py-2.5"
            />
          </div>
          <div>
            <label className="label-luxury">Free Shipping Threshold (₹)</label>
            <input
              type="number"
              value={form.freeShippingThreshold}
              onChange={(e) =>
                setForm({ ...form, freeShippingThreshold: e.target.value })
              }
              className="input-luxury py-2.5"
            />
          </div>
          <div>
            <label className="label-luxury">Standard Shipping (₹)</label>
            <input
              type="number"
              value={form.standardShipping}
              onChange={(e) =>
                setForm({ ...form, standardShipping: e.target.value })
              }
              className="input-luxury py-2.5"
            />
          </div>
          <div>
            <label className="label-luxury">Demo GST Rate (%)</label>
            <input
              type="number"
              value={form.taxRate}
              onChange={(e) => setForm({ ...form, taxRate: e.target.value })}
              className="input-luxury py-2.5"
            />
          </div>
        </div>
        <button type="submit" className="btn-primary py-2.5">
          <FiCheck className="h-4 w-4" /> Save Settings
        </button>
      </form>

      {/* Contact Messages */}
      <div className="border border-border bg-ivory p-6 space-y-4">
        <h2 className="font-serif text-2xl">
          Contact Inquiries ({messages.length})
        </h2>
        <div className="space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className="border border-border/80 bg-cream p-4 flex flex-wrap justify-between gap-4 text-xs"
            >
              <div className="max-w-2xl">
                <p className="font-medium text-charcoal">
                  {m.subject} — {m.name} ({m.email})
                </p>
                <p className="text-taupe mt-1">{m.message}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  updateMessageStatus(
                    m.id,
                    m.status === "open" ? "replied" : "open"
                  );
                  addToast("Message status updated.");
                }}
                className="h-fit border border-border px-3 py-1 text-[10px] uppercase tracking-wider hover:border-charcoal"
              >
                {m.status}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Return Requests */}
      <div className="border border-border bg-ivory p-6 space-y-4">
        <h2 className="font-serif text-2xl">
          Return Requests ({returns.length})
        </h2>
        <div className="space-y-3">
          {returns.map((r) => (
            <div
              key={r.id}
              className="border border-border/80 bg-cream p-4 flex flex-wrap justify-between gap-4 text-xs"
            >
              <div>
                <p className="font-medium text-charcoal">
                  {r.id} · Order {r.orderId} ({r.customer})
                </p>
                <p className="text-taupe mt-1">{r.reason}</p>
              </div>
              <select
                value={r.status}
                onChange={(e) => {
                  updateReturnStatus(r.id, e.target.value);
                  addToast("Return status updated.");
                }}
                className="border border-border bg-ivory px-2.5 py-1 text-xs h-fit"
              >
                <option>Pending Review</option>
                <option>Approved</option>
                <option>Rejected</option>
                <option>Refunded (Demo)</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Subscribers */}
      <div className="border border-border bg-ivory p-6 space-y-3">
        <h2 className="font-serif text-2xl">
          Newsletter Subscribers ({subscribers.length})
        </h2>
        <div className="flex flex-wrap gap-2">
          {subscribers.map((s) => (
            <span
              key={s.email}
              className="border border-border bg-cream px-3 py-1.5 text-xs text-charcoal"
            >
              {s.email} <span className="text-taupe">· {s.source}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
