"use client";

import { useState, useMemo } from "react";
import { FiSearch } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import { formatINR, formatDate } from "@/lib/utils";

export default function AdminCustomersPage() {
  const customers = useStoreData((s) => s.customers);
  const toggleCustomerStatus = useStoreData((s) => s.toggleCustomerStatus);
  const addToast = useUIStore((s) => s.addToast);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }, [customers, query]);

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow mb-1 text-terracotta-dark">Client Directory</p>
        <h1 className="font-serif text-4xl text-charcoal">
          Customers ({customers.length})
        </h1>
      </div>

      <div className="relative max-w-md">
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-taupe" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, email, city..."
          className="input-luxury pl-10 py-2.5"
        />
      </div>

      <div className="border border-border bg-ivory overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border bg-beige/45 text-[10px] uppercase tracking-[0.14em] text-taupe">
              <th className="px-4 py-3.5">Customer</th>
              <th className="px-4 py-3.5">Location</th>
              <th className="px-4 py-3.5">Joined</th>
              <th className="px-4 py-3.5">Orders</th>
              <th className="px-4 py-3.5">Total Spent</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3.5">
                  <p className="font-medium text-charcoal">{c.name}</p>
                  <p className="text-[11px] text-taupe">{c.email}</p>
                </td>
                <td className="px-4 py-3.5 text-taupe">
                  {c.city}, {c.state}
                </td>
                <td className="px-4 py-3.5 text-taupe">{formatDate(c.joinedAt)}</td>
                <td className="px-4 py-3.5">{c.totalOrders}</td>
                <td className="px-4 py-3.5 font-medium">
                  {formatINR(c.totalSpent)}
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                      c.status === "active"
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      toggleCustomerStatus(c.id);
                      addToast(`Updated demo account status for ${c.name}`);
                    }}
                    className="border border-border px-3 py-1 text-[11px] hover:border-charcoal"
                  >
                    {c.status === "active" ? "Block" : "Unblock"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
