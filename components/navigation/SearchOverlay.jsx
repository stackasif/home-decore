"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FiSearch, FiX, FiArrowRight, FiClock } from "react-icons/fi";
import { useUIStore } from "@/store/uiStore";
import { useStoreData } from "@/store/storeDataStore";
import { useAuthStore } from "@/store/authStore";
import { formatINR } from "@/lib/utils";

const POPULAR_SEARCHES = [
  "Ceramic vase",
  "Wool rug",
  "Table lamp",
  "Linen cushions",
  "Brass mirror",
  "Sandalwood candle",
];

export default function SearchOverlay() {
  const router = useRouter();
  const inputRef = useRef(null);
  const isSearchOpen = useUIStore((s) => s.isSearchOpen);
  const closeSearch = useUIStore((s) => s.closeSearch);
  const products = useStoreData((s) => s.products);
  const categories = useStoreData((s) => s.categories);
  const recentSearches = useAuthStore((s) => s.recentSearches);
  const addRecentSearch = useAuthStore((s) => s.addRecentSearch);
  const clearRecentSearches = useAuthStore((s) => s.clearRecentSearches);

  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim().toLowerCase()), 180);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e) => {
      if (e.key === "Escape") closeSearch();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isSearchOpen, closeSearch]);

  const matchedProducts = useMemo(() => {
    if (!debounced) return [];
    return products
      .filter((p) => p.status !== "draft")
      .filter((p) => {
        const hay = [
          p.name,
          p.sku,
          p.categoryName,
          p.subcategory,
          p.description,
          p.material,
          ...(p.tags || []),
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(debounced);
      })
      .slice(0, 6);
  }, [debounced, products]);

  const matchedCategories = useMemo(() => {
    if (!debounced) return [];
    return categories
      .filter(
        (c) =>
          c.name.toLowerCase().includes(debounced) ||
          c.shortName.toLowerCase().includes(debounced) ||
          (c.subcategories || []).some((s) =>
            s.toLowerCase().includes(debounced)
          )
      )
      .slice(0, 4);
  }, [debounced, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    addRecentSearch(query.trim());
    closeSearch();
    router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
  };

  const applySuggestion = (term) => {
    setQuery(term);
    addRecentSearch(term);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[115]"
          role="dialog"
          aria-modal="true"
          aria-label="Search Aurelia Home"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="absolute inset-0 bg-charcoal/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] overflow-y-auto bg-ivory border-b border-border shadow-elevated"
          >
            <div className="container-luxury py-8">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-4 border-b border-charcoal pb-4"
              >
                <FiSearch className="h-5 w-5 text-taupe shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search lamps, stoneware vases, rugs, SKU, or styles..."
                  className="w-full bg-transparent font-serif text-2xl sm:text-3xl text-charcoal placeholder:text-taupe-light focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs uppercase tracking-[0.14em] text-taupe hover:text-charcoal"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-2 text-charcoal hover:text-terracotta-dark"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </form>

              {!debounced ? (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="eyebrow">Recent Searches</p>
                      {recentSearches.length > 0 && (
                        <button
                          type="button"
                          onClick={clearRecentSearches}
                          className="text-[11px] text-taupe hover:text-charcoal underline"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    {recentSearches.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => applySuggestion(term)}
                            className="inline-flex items-center gap-1.5 border border-border bg-cream px-3.5 py-2 text-xs text-charcoal hover:border-charcoal transition-colors"
                          >
                            <FiClock className="h-3 w-3 text-taupe" />
                            {term}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-taupe">No recent searches yet.</p>
                    )}
                  </div>

                  <div>
                    <p className="eyebrow mb-3">Popular Searches</p>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => applySuggestion(term)}
                          className="border border-border bg-beige/60 px-3.5 py-2 text-xs text-charcoal hover:border-terracotta hover:text-terracotta-dark transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-8">
                  {matchedCategories.length > 0 && (
                    <div className="mb-7">
                      <p className="eyebrow mb-3">Matching Categories</p>
                      <div className="flex flex-wrap gap-2">
                        {matchedCategories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/category/${cat.slug}`}
                            onClick={closeSearch}
                            className="inline-flex items-center gap-2 border border-border bg-cream px-4 py-2 text-xs text-charcoal hover:border-charcoal"
                          >
                            {cat.name}
                            <FiArrowRight className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedProducts.length > 0 ? (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <p className="eyebrow">
                          Products ({matchedProducts.length} shown)
                        </p>
                        <button
                          type="button"
                          onClick={handleSubmit}
                          className="btn-ghost text-[11px]"
                        >
                          View all results <FiArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {matchedProducts.map((p) => (
                          <Link
                            key={p.id}
                            href={`/product/${p.slug}`}
                            onClick={() => {
                              addRecentSearch(query);
                              closeSearch();
                            }}
                            className="group block"
                          >
                            <div className="aspect-[4/5] overflow-hidden bg-beige">
                              <img
                                src={p.images?.[0]}
                                alt={p.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <p className="mt-2 font-serif text-sm text-charcoal line-clamp-1 group-hover:text-terracotta-dark">
                              {p.name}
                            </p>
                            <p className="text-xs text-taupe">
                              {formatINR(p.price)}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="py-10 text-center border border-border bg-cream">
                      <p className="font-serif text-2xl text-charcoal mb-2">
                        No pieces found for “{query}”
                      </p>
                      <p className="text-xs text-taupe mb-5">
                        Try searching by material, room, or browse one of our popular categories.
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {POPULAR_SEARCHES.slice(0, 4).map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => applySuggestion(term)}
                            className="border border-border bg-ivory px-3.5 py-2 text-xs hover:border-charcoal"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
