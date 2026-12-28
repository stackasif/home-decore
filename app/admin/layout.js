"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiHome,
  FiBox,
  FiGrid,
  FiShoppingBag,
  FiUsers,
  FiTag,
  FiLayout,
  FiStar,
  FiSettings,
  FiMenu,
  FiX,
  FiExternalLink,
  FiBell,
} from "react-icons/fi";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin", icon: FiHome },
  { label: "Products", href: "/admin/products", icon: FiBox },
  { label: "Categories", href: "/admin/categories", icon: FiGrid },
  { label: "Orders", href: "/admin/orders", icon: FiShoppingBag },
  { label: "Customers", href: "/admin/customers", icon: FiUsers },
  { label: "Coupons", href: "/admin/coupons", icon: FiTag },
  { label: "Homepage CMS", href: "/admin/homepage", icon: FiLayout },
  { label: "Reviews", href: "/admin/reviews", icon: FiStar },
  { label: "Settings & Inbox", href: "/admin/settings", icon: FiSettings },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col bg-charcoal text-ivory">
      <div className="flex items-center justify-between border-b border-ivory/10 px-6 py-5">
        <Link href="/admin" className="flex flex-col leading-none">
          <span className="font-serif text-xl tracking-[0.2em] text-ivory">
            AURELIA
          </span>
          <span className="text-[9px] uppercase tracking-[0.28em] text-sand mt-1">
            Admin Console
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden text-ivory/70 hover:text-ivory"
          aria-label="Close sidebar"
        >
          <FiX className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
        {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-wide transition-colors ${
                active
                  ? "bg-terracotta text-ivory font-medium"
                  : "text-ivory/75 hover:bg-charcoal-light hover:text-ivory"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-ivory/10 p-4 space-y-2">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 border border-ivory/25 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ivory/90 hover:border-sand hover:text-sand transition-colors"
        >
          View Storefront <FiExternalLink className="h-3.5 w-3.5" />
        </Link>
        <p className="text-[10px] text-center text-ivory/45">
          Local Demo Mode · No Backend
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F3EFE8] text-charcoal">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden flex">
          <div
            className="absolute inset-0 bg-charcoal/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 h-full">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-ivory/95 px-5 sm:px-8 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-1.5 text-charcoal"
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <p className="text-xs uppercase tracking-[0.14em] text-taupe hidden sm:block">
              Frontend Demo Admin · Changes persist in localStorage
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="relative p-1.5 text-taupe">
              <FiBell className="h-4 w-4" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-terracotta" />
            </span>
            <div className="flex items-center gap-2.5 border-l border-border pl-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal text-[11px] font-medium text-ivory">
                AH
              </div>
              <div className="hidden sm:block text-xs leading-tight">
                <p className="font-medium text-charcoal">Admin Demo</p>
                <p className="text-[10px] text-taupe">Creative Director</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
