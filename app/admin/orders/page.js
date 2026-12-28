"use client";

import { useState, useMemo } from "react";
import { FiSearch } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import {
  formatINR,
  formatDate,
  ORDER_STATUSES,
  STATUS_COLORS,
} from "@/lib/utils";

export default function AdminOrdersPage() {
  const orders = useStoreData((s) => s.orders);
  const updateOrder = useStoreData((s) => s.updateOrder);
  const addToast = useUIStore((s) => s.addToast);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter && o.status !== statusFilter) return false;
      if (q) {
        return (
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, query, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow mb-1 text-terracotta-dark">Order Lifecycle</p>
        <h1 className="font-serif text-4xl text-charcoal">
          Orders ({orders.length})
        </h1>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-taupe" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order ID, customer..."
            className="input-luxury pl-10 py-2.5"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-luxury w-auto py-2.5"
        >
          <option value="">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((order) => (
          <div key={order.id} className="border border-border bg-ivory p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-3">
              <div>
                <p className="font-serif text-2xl text-charcoal">{order.id}</p>
                <p className="text-xs text-taupe">
                  {order.customerName} ({order.customerEmail}) ·{" "}
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-medium ${
                    STATUS_COLORS[order.status] || "bg-beige"
                  }`}
                >
                  {order.status}
                </span>
                <select
                  value={order.status}
                  onChange={(e) => {
                    updateOrder(order.id, { status: e.target.value });
                    addToast(`Order ${order.id} updated to ${e.target.value}`);
                  }}
                  className="border border-border bg-cream px-2.5 py-1.5 text-xs"
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <span className="font-medium text-sm">
                  {formatINR(order.total)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1 text-taupe">
                <p className="text-charcoal font-medium">Shipping Address</p>
                <p>
                  {order.address?.houseNo}, {order.address?.street},{" "}
                  {order.address?.city}, {order.address?.state} —{" "}
                  {order.address?.pincode}
                </p>
                <p>Payment: {order.paymentMethod}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:items-end">
                <div className="flex-1">
                  <label className="label-luxury mb-1">Courier</label>
                  <input
                    value={order.courier || ""}
                    onChange={(e) =>
                      updateOrder(order.id, { courier: e.target.value })
                    }
                    placeholder="Blue Dart / Delhivery"
                    className="input-luxury py-1.5 text-xs"
                  />
                </div>
                <div className="flex-1">
                  <label className="label-luxury mb-1">Tracking #</label>
                  <input
                    value={order.trackingNumber || ""}
                    onChange={(e) =>
                      updateOrder(order.id, { trackingNumber: e.target.value })
                    }
                    placeholder="Enter AWB"
                    className="input-luxury py-1.5 text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
