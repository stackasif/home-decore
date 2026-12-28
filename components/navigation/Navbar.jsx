"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiChevronDown,
  FiArrowRight,
} from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useUIStore } from "@/store/uiStore";
import { useStoreData } from "@/store/storeDataStore";
import AnnouncementBar from "@/components/navigation/AnnouncementBar";
import SearchOverlay from "@/components/navigation/SearchOverlay";
import CartDrawer from "@/components/cart/CartDrawer";
import QuickViewModal from "@/components/products/QuickViewModal";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/shop", hasMega: true },
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "Collections", href: "/collections" },
  { label: "Inspiration", href: "/collections#rooms" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const categories = useStoreData((s) => s.categories);
  const cartItems = useCartStore((s) => s.items);
  const wishlistItems = useWishlistStore((s) => s.items);
  const openSearch = useUIStore((s) => s.openSearch);
  const openCart = useUIStore((s) => s.openCart);
  const isMobileMenuOpen = useUIStore((s) => s.isMobileMenuOpen);
  const openMobileMenu = useUIStore((s) => s.openMobileMenu);
  const closeMobileMenu = useUIStore((s) => s.closeMobileMenu);

  const isHome = pathname === "/";

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  const cartCount = mounted
    ? cartItems.reduce((sum, i) => sum + Number(i.quantity || 1), 0)
    : 0;
  const wishlistCount = mounted ? wishlistItems.length : 0;

  const isSolid = scrolled || !isHome || megaOpen;
  const featuredCats = categories.slice(0, 8);
  const visualCats = categories.filter((c) => c.featured).slice(0, 3);

  return (
    <>
      <AnnouncementBar />
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isSolid
            ? "bg-ivory/95 backdrop-blur-md border-b border-border text-charcoal"
            : "bg-ivory/95 border-b border-border/60 text-charcoal"
        }`}
      >
        <div className="container-luxury flex h-[74px] items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Open menu"
              className="p-2 -ml-2 text-charcoal hover:text-terracotta-dark transition-colors"
            >
              <FiMenu className="h-5 w-5" />
            </button>
          </div>

          {/* Brand Logo */}
          <Link
            href="/"
            className="flex flex-col items-start lg:items-start leading-none shrink-0"
          >
            <span className="font-serif text-2xl sm:text-[26px] tracking-[0.18em] text-charcoal font-medium">
              AURELIA
            </span>
            <span className="font-sans text-[8px] uppercase tracking-[0.42em] text-taupe mt-0.5 pl-0.5">
              Home
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {NAV_LINKS.map((link) =>
              link.hasMega ? (
                <button
                  key={link.label}
                  type="button"
                  onMouseEnter={() => setMegaOpen(true)}
                  onClick={() => setMegaOpen((v) => !v)}
                  className={`inline-flex items-center gap-1 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-terracotta-dark ${
                    megaOpen ? "text-terracotta-dark" : "text-charcoal"
                  }`}
                >
                  {link.label}
                  <FiChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      megaOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  className={`py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-terracotta-dark ${
                    pathname === link.href ? "text-terracotta-dark" : "text-charcoal"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products"
              className="p-2 text-charcoal hover:text-terracotta-dark transition-colors"
            >
              <FiSearch className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-2 text-charcoal hover:text-terracotta-dark transition-colors"
            >
              <FiUser className="h-[18px] w-[18px]" />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-charcoal hover:text-terracotta-dark transition-colors"
            >
              <FiHeart className="h-[18px] w-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-terracotta px-1 text-[9px] font-semibold text-ivory">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping bag"
              className="relative p-2 text-charcoal hover:text-terracotta-dark transition-colors"
            >
              <FiShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-charcoal px-1 text-[9px] font-semibold text-ivory">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              href="/admin"
              className="hidden xl:inline-flex border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-taupe hover:border-charcoal hover:text-charcoal transition-colors ml-1"
            >
              Admin
            </Link>
          </div>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute inset-x-0 top-full border-b border-border bg-ivory shadow-elevated"
            >
              <div className="container-luxury py-10 grid grid-cols-12 gap-8">
                <div className="col-span-4 border-r border-border pr-8">
                  <p className="eyebrow mb-4">Shop by Category</p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/category/${cat.slug}`}
                        onClick={() => setMegaOpen(false)}
                        className="text-xs text-charcoal hover:text-terracotta-dark transition-colors truncate"
                      >
                        {cat.shortName}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/shop"
                    onClick={() => setMegaOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-terracotta-dark hover:text-charcoal transition-colors"
                  >
                    View All Products <FiArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="col-span-8 grid grid-cols-3 gap-6">
                  {visualCats.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                      className="group block"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-beige">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 font-serif text-lg text-charcoal group-hover:text-terracotta-dark transition-colors">
                        {cat.name}
                      </p>
                      <p className="text-[11px] text-taupe line-clamp-1">
                        {cat.subcategories.slice(0, 2).join(" · ")}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[105] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="absolute inset-0 bg-charcoal/50 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-[85vw] max-w-sm flex-col bg-ivory shadow-drawer overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-border px-6 py-5">
                <span className="font-serif text-xl tracking-[0.2em]">
                  AURELIA
                </span>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                  className="p-1 text-charcoal"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col px-6 py-6 space-y-1">
                {NAV_LINKS.filter((l) => !l.hasMega).map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="border-b border-border/60 py-3.5 font-serif text-2xl text-charcoal hover:text-terracotta-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="px-6 py-2">
                <p className="eyebrow mb-3">Categories</p>
                <div className="grid grid-cols-2 gap-y-2.5 gap-x-3">
                  {featuredCats.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.slug}`}
                      onClick={closeMobileMenu}
                      className="text-xs text-taupe hover:text-charcoal"
                    >
                      {cat.shortName}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-auto border-t border-border p-6 space-y-3 bg-beige/40">
                <Link
                  href="/account"
                  onClick={closeMobileMenu}
                  className="btn-primary w-full py-3"
                >
                  My Account
                </Link>
                <Link
                  href="/admin"
                  onClick={closeMobileMenu}
                  className="btn-secondary w-full py-3"
                >
                  Admin Dashboard
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Overlays */}
      <SearchOverlay />
      <CartDrawer />
      <QuickViewModal />
    </>
  );
}
