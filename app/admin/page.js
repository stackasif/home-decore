"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import {
  FiTrendingUp,
  FiShoppingBag,
  FiUsers,
  FiBox,
  FiAlertTriangle,
} from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { REVENUE_SERIES, CATEGORY_SALES } from "@/data/dashboard";
import { formatINR, STATUS_COLORS, formatDate } from "@/lib/utils";

export default function AdminDashboardPage() {
  const [range, setRange] = useState("12m");
  const products = useStoreData((s) => s.products);
  const orders = useStoreData((s) => s.orders);
  const customers = useStoreData((s) => s.customers);

  const stats = useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((s, o) => s + Number(o.total || 0), 0);
    const pending = orders.filter((o) => o.status === "Pending").length;
    const processing = orders.filter((o) => o.status === "Processing").length;
    const delivered = orders.filter((o) => o.status === "Delivered").length;
    const lowStock = products.filter((p) => p.stock <= 6);
    return { totalRevenue, pending, processing, delivered, lowStock };
  }, [products, orders]);

  const chartData = REVENUE_SERIES[range] || REVENUE_SERIES["12m"];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1 text-terracotta-dark">Analytics Overview</p>
          <h1 className="font-serif text-4xl text-charcoal">
            Store Performance
          </h1>
        </div>
        <div className="flex border border-border bg-cream">
          {[
            { id: "7d", label: "7 Days" },
            { id: "30d", label: "30 Days" },
            { id: "12m", label: "12 Months" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRange(opt.id)}
              className={`px-4 py-2 text-xs transition-colors ${
                range === opt.id
                  ? "bg-charcoal text-ivory"
                  : "text-taupe hover:text-charcoal"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {[
          {
            label: "Total Demo Revenue",
            value: formatINR(stats.totalRevenue + 1245000),
            sub: "+18.4% vs last period",
            icon: FiTrendingUp,
          },
          {
            label: "Total Orders",
            value: orders.length,
            sub: `${stats.pending} pending · ${stats.processing} processing`,
            icon: FiShoppingBag,
          },
          {
            label: "Total Customers",
            value: customers.length,
            sub: `${customers.filter((c) => c.status === "active").length} active`,
            icon: FiUsers,
          },
          {
            label: "Catalog Products",
            value: products.length,
            sub: `${stats.lowStock.length} low-stock alerts`,
            icon: FiBox,
          },
        ].map(({ label, value, sub, icon: Icon }) => (
          <div key={label} className="border border-border bg-ivory p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                {label}
              </p>
              <Icon className="h-4 w-4 text-terracotta" />
            </div>
            <p className="font-serif text-3xl text-charcoal">{value}</p>
            <p className="text-[11px] text-taupe mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 border border-border bg-ivory p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl">Revenue Trend (Simulated)</h2>
            <span className="text-[11px] uppercase tracking-[0.14em] text-taupe">
              INR ₹
            </span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A77C5B" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#A77C5B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5DDD0" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#777365" }} />
                <YAxis
                  tick={{ fontSize: 11, fill: "#777365" }}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value) => [formatINR(value), "Revenue"]}
                  contentStyle={{
                    backgroundColor: "#282720",
                    border: "none",
                    color: "#F7F4EE",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#A77C5B"
                  strokeWidth={2}
                  fill="url(#revGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 border border-border bg-ivory p-6">
          <h2 className="font-serif text-2xl mb-6">Sales by Category (%)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CATEGORY_SALES} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5DDD0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#777365" }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={70}
                  tick={{ fontSize: 11, fill: "#282720" }}
                />
                <Tooltip
                  formatter={(v) => [`${v}%`, "Share"]}
                  contentStyle={{
                    backgroundColor: "#282720",
                    border: "none",
                    color: "#F7F4EE",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="value" fill="#282720" barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent orders */}
        <div className="lg:col-span-7 border border-border bg-ivory p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl">Recent Orders</h2>
            <Link href="/admin/orders" className="btn-ghost text-[11px]">
              Manage all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-[10px] uppercase tracking-[0.14em] text-taupe">
                  <th className="py-3 pr-3">Order</th>
                  <th className="py-3 pr-3">Customer</th>
                  <th className="py-3 pr-3">Date</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id} className="border-b border-border/60 last:border-0">
                    <td className="py-3 pr-3 font-medium">{o.id}</td>
                    <td className="py-3 pr-3 text-taupe">{o.customerName}</td>
                    <td className="py-3 pr-3 text-taupe">{formatDate(o.createdAt)}</td>
                    <td className="py-3 pr-3">
                      <span
                        className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                          STATUS_COLORS[o.status] || "bg-beige"
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-medium">
                      {formatINR(o.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="lg:col-span-5 border border-border bg-ivory p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl flex items-center gap-2">
              <FiAlertTriangle className="h-5 w-5 text-terracotta" />
              Low-Stock Alerts
            </h2>
            <Link href="/admin/products" className="btn-ghost text-[11px]">
              Inventory
            </Link>
          </div>
          <div className="space-y-3">
            {stats.lowStock.slice(0, 5).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 border border-border/70 bg-cream p-3 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.images?.[0]}
                    alt={p.name}
                    className="h-10 w-10 object-cover bg-beige shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-medium truncate">{p.name}</p>
                    <p className="text-[11px] text-taupe">{p.sku}</p>
                  </div>
                </div>
                <span className="shrink-0 bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-medium">
                  {p.stock} left
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
