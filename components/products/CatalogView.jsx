"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiSliders,
  FiGrid,
  FiList,
  FiX,
  FiSearch,
  FiChevronDown,
} from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { filterAndSortProducts, formatINR, slugify } from "@/lib/utils";
import ProductCard from "@/components/products/ProductCard";

const PAGE_SIZE = 12;

export default function CatalogView({ fixedCategory = null }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const products = useStoreData((s) => s.products);
  const categories = useStoreData((s) => s.categories);

  const [viewMode, setViewMode] = useState("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(
    fixedCategory || searchParams.get("category") || ""
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    searchParams.get("subcategory") || ""
  );
  const [selectedCollection, setSelectedCollection] = useState(
    searchParams.get("collection") || ""
  );
  const [selectedRoom, setSelectedRoom] = useState(
    searchParams.get("room") || ""
  );
  const [maxPrice, setMaxPrice] = useState(
    Number(searchParams.get("maxPrice")) || 50000
  );
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [onlyNew, setOnlyNew] = useState(searchParams.get("filter") === "new");
  const [sort, setSort] = useState(searchParams.get("sort") || "featured");

  // Sync URL updates when navigating from navbar/homepage
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    if (!fixedCategory) {
      setSelectedCategory(searchParams.get("category") || "");
    }
    setSelectedSubcategory(searchParams.get("subcategory") || "");
    setSelectedCollection(searchParams.get("collection") || "");
    setSelectedRoom(searchParams.get("room") || "");
    setOnlyNew(searchParams.get("filter") === "new");
    if (searchParams.get("sort")) setSort(searchParams.get("sort"));
  }, [searchParams, fixedCategory]);

  // Unique facet options
  const facets = useMemo(() => {
    const mats = new Set();
    const cols = new Set();
    const szs = new Set();
    products.forEach((p) => {
      if (p.material) mats.add(p.material);
      (p.colors || []).forEach((c) => cols.add(c.name));
      (p.sizes || []).forEach((s) => szs.add(s));
    });
    return {
      materials: Array.from(mats).slice(0, 12),
      colors: Array.from(cols).slice(0, 12),
      sizes: Array.from(szs).slice(0, 10),
    };
  }, [products]);

  const activeCategoryObj = categories.find(
    (c) => c.slug === (fixedCategory || selectedCategory)
  );

  const filtered = useMemo(() => {
    return filterAndSortProducts(products, {
      search,
      category: fixedCategory || selectedCategory,
      subcategory: selectedSubcategory,
      collection: selectedCollection,
      room: selectedRoom,
      maxPrice,
      materials: selectedMaterials,
      colors: selectedColors,
      sizes: selectedSizes,
      inStockOnly,
      minRating,
      isNew: onlyNew,
      sort,
    });
  }, [
    products,
    search,
    fixedCategory,
    selectedCategory,
    selectedSubcategory,
    selectedCollection,
    selectedRoom,
    maxPrice,
    selectedMaterials,
    selectedColors,
    selectedSizes,
    inStockOnly,
    minRating,
    onlyNew,
    sort,
  ]);

  const displayed = filtered.slice(0, visibleCount);

  const toggleItem = (list, setter, value) => {
    setter(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
    );
    setVisibleCount(PAGE_SIZE);
  };

  const clearAll = () => {
    setSearch("");
    if (!fixedCategory) setSelectedCategory("");
    setSelectedSubcategory("");
    setSelectedCollection("");
    setSelectedRoom("");
    setMaxPrice(50000);
    setSelectedMaterials([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setInStockOnly(false);
    setMinRating(0);
    setOnlyNew(false);
    setSort("featured");
    if (!fixedCategory) router.replace("/shop", { scroll: false });
  };

  const hasActiveFilters =
    search ||
    (!fixedCategory && selectedCategory) ||
    selectedSubcategory ||
    selectedCollection ||
    selectedRoom ||
    maxPrice < 50000 ||
    selectedMaterials.length > 0 ||
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    inStockOnly ||
    minRating > 0 ||
    onlyNew;

  const filterSidebarContent = (
    <div className="space-y-7 text-xs">
      {/* Search inside catalog */}
      <div>
        <p className="label-luxury mb-2">Refine Search</p>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-taupe" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, material, SKU..."
            className="input-luxury pl-9 py-2.5 text-xs"
          />
        </div>
      </div>

      {/* Categories */}
      {!fixedCategory && (
        <div className="border-t border-border pt-6">
          <p className="label-luxury mb-3">Categories</p>
          <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("");
                setSelectedSubcategory("");
              }}
              className={`block w-full text-left py-1 transition-colors ${
                !selectedCategory
                  ? "text-charcoal font-medium"
                  : "text-taupe hover:text-charcoal"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setSelectedSubcategory("");
                }}
                className={`block w-full text-left py-1 transition-colors ${
                  selectedCategory === cat.slug
                    ? "text-terracotta-dark font-medium"
                    : "text-taupe hover:text-charcoal"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Subcategories */}
      {activeCategoryObj?.subcategories?.length > 0 && (
        <div className="border-t border-border pt-6">
          <p className="label-luxury mb-3">Subcategory</p>
          <div className="flex flex-wrap gap-1.5">
            {activeCategoryObj.subcategories.map((sub) => {
              const active = slugify(selectedSubcategory) === slugify(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubcategory(active ? "" : sub)}
                  className={`border px-2.5 py-1.5 text-[11px] transition-colors ${
                    active
                      ? "border-charcoal bg-charcoal text-ivory"
                      : "border-border bg-cream text-charcoal hover:border-charcoal"
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="border-t border-border pt-6">
        <div className="flex items-center justify-between mb-2">
          <p className="label-luxury mb-0">Max Price</p>
          <span className="font-medium text-charcoal">{formatINR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={1500}
          max={50000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-terracotta cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-taupe mt-1">
          <span>₹1,500</span>
          <span>₹50,000</span>
        </div>
      </div>

      {/* Materials */}
      <div className="border-t border-border pt-6">
        <p className="label-luxury mb-3">Material</p>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {facets.materials.map((mat) => (
            <label
              key={mat}
              className="flex items-center gap-2.5 cursor-pointer text-taupe hover:text-charcoal"
            >
              <input
                type="checkbox"
                checked={selectedMaterials.includes(mat)}
                onChange={() =>
                  toggleItem(selectedMaterials, setSelectedMaterials, mat)
                }
                className="accent-charcoal h-3.5 w-3.5"
              />
              <span>{mat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="border-t border-border pt-6">
        <p className="label-luxury mb-3">Color Tone</p>
        <div className="flex flex-wrap gap-1.5">
          {facets.colors.map((col) => {
            const active = selectedColors.includes(col);
            return (
              <button
                key={col}
                type="button"
                onClick={() =>
                  toggleItem(selectedColors, setSelectedColors, col)
                }
                className={`border px-2.5 py-1 text-[11px] transition-colors ${
                  active
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-border bg-cream text-taupe hover:border-charcoal hover:text-charcoal"
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rating & Availability */}
      <div className="border-t border-border pt-6 space-y-3">
        <p className="label-luxury mb-2">Availability & Rating</p>
        <label className="flex items-center gap-2.5 cursor-pointer text-charcoal">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-charcoal h-3.5 w-3.5"
          />
          <span>In stock only</span>
        </label>
        <label className="flex items-center gap-2.5 cursor-pointer text-charcoal">
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="accent-charcoal h-3.5 w-3.5"
          />
          <span>New arrivals only</span>
        </label>
        <div className="pt-2">
          <p className="text-[11px] text-taupe mb-2">Minimum Rating</p>
          <div className="flex gap-1.5">
            {[0, 4.5, 4.8].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setMinRating(r)}
                className={`border px-2.5 py-1 text-[11px] ${
                  minRating === r
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-border bg-cream text-charcoal"
                }`}
              >
                {r === 0 ? "Any" : `${r}★+`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="w-full border border-charcoal py-2.5 text-[11px] uppercase tracking-[0.14em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-luxury py-10 lg:py-14">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4 mb-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex lg:hidden items-center gap-2 border border-charcoal px-3.5 py-2 text-[11px] uppercase tracking-[0.14em]"
          >
            <FiSliders className="h-3.5 w-3.5" />
            Filters
          </button>
          <p className="text-xs text-taupe">
            Showing <span className="font-medium text-charcoal">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "piece" : "pieces"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
              className="appearance-none border border-border bg-cream pl-3.5 pr-9 py-2 text-xs text-charcoal focus:border-charcoal focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="popularity">Sort: Popularity</option>
              <option value="rating">Sort: Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <FiChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-taupe" />
          </div>

          <div className="hidden sm:flex items-center border border-border bg-cream">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`p-2 ${
                viewMode === "grid"
                  ? "bg-charcoal text-ivory"
                  : "text-taupe hover:text-charcoal"
              }`}
            >
              <FiGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`p-2 ${
                viewMode === "list"
                  ? "bg-charcoal text-ivory"
                  : "text-taupe hover:text-charcoal"
              }`}
            >
              <FiList className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active filter pills */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {selectedCollection && (
            <span className="inline-flex items-center gap-1.5 bg-beige px-3 py-1 text-[11px] text-charcoal">
              Collection: {selectedCollection}
              <button
                type="button"
                onClick={() => setSelectedCollection("")}
                aria-label="Remove collection filter"
              >
                <FiX className="h-3 w-3" />
              </button>
            </span>
          )}
          {selectedRoom && (
            <span className="inline-flex items-center gap-1.5 bg-beige px-3 py-1 text-[11px] text-charcoal">
              Room: {selectedRoom}
              <button
                type="button"
                onClick={() => setSelectedRoom("")}
                aria-label="Remove room filter"
              >
                <FiX className="h-3 w-3" />
              </button>
            </span>
          )}
          {search && (
            <span className="inline-flex items-center gap-1.5 bg-beige px-3 py-1 text-[11px] text-charcoal">
              “{search}”
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Remove search filter"
              >
                <FiX className="h-3 w-3" />
              </button>
            </span>
          )}
          {selectedSubcategory && (
            <span className="inline-flex items-center gap-1.5 bg-beige px-3 py-1 text-[11px] text-charcoal">
              {selectedSubcategory}
              <button
                type="button"
                onClick={() => setSelectedSubcategory("")}
                aria-label="Remove subcategory filter"
              >
                <FiX className="h-3 w-3" />
              </button>
            </span>
          )}
          <button
            type="button"
            onClick={clearAll}
            className="text-[11px] uppercase tracking-[0.12em] text-terracotta-dark underline ml-2"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 xl:gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">{filterSidebarContent}</aside>

        {/* Product Grid */}
        <div>
          {displayed.length === 0 ? (
            <div className="border border-border bg-cream py-20 px-6 text-center">
              <p className="font-serif text-3xl text-charcoal mb-3">
                No pieces match your selection
              </p>
              <p className="text-xs text-taupe max-w-sm mx-auto mb-6">
                Try relaxing your price range, clearing one of the filters, or
                exploring our full collection.
              </p>
              <button type="button" onClick={clearAll} className="btn-primary">
                Reset Filters
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {displayed.map((product) => (
                <ProductCard key={product.id} product={product} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {displayed.map((product) => (
                <ProductCard key={product.id} product={product} layout="list" />
              ))}
            </div>
          )}

          {visibleCount < filtered.length && (
            <div className="mt-14 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="btn-secondary"
              >
                Load More Pieces ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[110] lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-charcoal/50"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col bg-ivory shadow-drawer"
            >
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <h2 className="font-serif text-2xl">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6">
                {filterSidebarContent}
              </div>
              <div className="border-t border-border p-4 bg-cream">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="btn-primary w-full py-3"
                >
                  Show {filtered.length} Pieces
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
