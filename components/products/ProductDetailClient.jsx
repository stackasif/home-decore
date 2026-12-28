"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiChevronRight,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTruck,
  FiRefreshCw,
  FiShield,
  FiMaximize2,
  FiX,
  FiCheck,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useStoreData } from "@/store/storeDataStore";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";
import {
  checkPincodeDelivery,
  formatINR,
  getDiscountPercent,
} from "@/lib/utils";
import RatingStars from "@/components/ui/RatingStars";
import ProductCard from "@/components/products/ProductCard";

export default function ProductDetailClient({ slug }) {
  const router = useRouter();
  const products = useStoreData((s) => s.products);
  const reviews = useStoreData((s) => s.reviews);
  const addReview = useStoreData((s) => s.addReview);
  const addItem = useCartStore((s) => s.addItem);
  const wishlistItems = useWishlistStore((s) => s.items);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const recentlyViewedIds = useAuthStore((s) => s.recentlyViewed);
  const addRecentlyViewed = useAuthStore((s) => s.addRecentlyViewed);
  const openCart = useUIStore((s) => s.openCart);
  const addToast = useUIStore((s) => s.addToast);

  const product = products.find((p) => p.slug === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pinResult, setPinResult] = useState(null);
  const [activeTab, setActiveTab] = useState("highlights");
  const [mounted, setMounted] = useState(false);

  // Sample review form
  const [revName, setRevName] = useState("");
  const [revTitle, setRevTitle] = useState("");
  const [revComment, setRevComment] = useState("");
  const [revRating, setRevRating] = useState(5);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0] || null);
      setActiveImage(0);
      setQuantity(1);
      addRecentlyViewed(product.id);
    }
  }, [product?.id]);

  const productReviews = useMemo(
    () =>
      reviews.filter(
        (r) =>
          (r.productId === product?.id || !r.productId) &&
          r.status === "approved"
      ),
    [reviews, product?.id]
  );

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          p.status !== "draft" &&
          p.categorySlug === product.categorySlug
      )
      .slice(0, 4);
  }, [products, product]);

  const freqBought = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          p.status !== "draft" &&
          p.categorySlug !== product.categorySlug
      )
      .slice(0, 3);
  }, [products, product]);

  const recentlyViewed = useMemo(() => {
    if (!mounted) return [];
    return recentlyViewedIds
      .filter((id) => id !== product?.id)
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean)
      .slice(0, 4);
  }, [mounted, recentlyViewedIds, products, product?.id]);

  if (!product) {
    return (
      <div className="container-luxury py-28 text-center">
        <p className="eyebrow mb-3">Not Found</p>
        <h1 className="font-serif text-4xl mb-4">This piece is unavailable</h1>
        <Link href="/shop" className="btn-primary">
          Return to Shop
        </Link>
      </div>
    );
  }

  const activePrice = selectedVariant?.price ?? product.price;
  const activeStock = selectedVariant?.stock ?? product.stock;
  const activeSku = selectedVariant?.sku ?? product.sku;
  const discount = getDiscountPercent(activePrice, product.compareAtPrice);
  const isWishlisted = mounted && wishlistItems.includes(product.id);

  const handleAddToCart = (redirectCheckout = false) => {
    if (activeStock <= 0) return;
    addItem(product, selectedVariant, quantity);
    addToast(`${product.name} added to bag`);
    if (redirectCheckout) {
      router.push("/checkout");
    } else {
      openCart();
    }
  };

  const handlePinCheck = (e) => {
    e.preventDefault();
    setPinResult(checkPincodeDelivery(pincode));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) {
      addToast("Please fill in your name and review message.", "error");
      return;
    }
    addReview({
      productId: product.id,
      productName: product.name,
      author: revName.trim(),
      city: "India",
      rating: revRating,
      title: revTitle.trim() || "Lovely piece",
      comment: revComment.trim(),
    });
    setRevName("");
    setRevTitle("");
    setRevComment("");
    addToast("Thank you! Your sample review has been added.");
  };

  return (
    <div className="bg-ivory">
      {/* Breadcrumb */}
      <div className="container-luxury pt-6 pb-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-taupe"
        >
          <Link href="/" className="hover:text-charcoal">
            Home
          </Link>
          <FiChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:text-charcoal">
            Shop
          </Link>
          <FiChevronRight className="h-3 w-3" />
          <Link
            href={`/category/${product.categorySlug}`}
            className="hover:text-charcoal"
          >
            {product.categoryName}
          </Link>
          <FiChevronRight className="h-3 w-3" />
          <span className="text-charcoal truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="container-luxury pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5] overflow-hidden bg-beige group">
              <img
                src={product.images?.[activeImage] || product.images?.[0]}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105 cursor-zoom-in"
                onClick={() => setFullscreen(true)}
              />
              {discount > 0 && (
                <span className="absolute left-4 top-4 bg-charcoal px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ivory">
                  Save {discount}%
                </span>
              )}
              <button
                type="button"
                onClick={() => setFullscreen(true)}
                aria-label="Open fullscreen viewer"
                className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center bg-ivory/90 text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
              >
                <FiMaximize2 className="h-4 w-4" />
              </button>
            </div>

            {product.images?.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`relative h-24 w-20 shrink-0 overflow-hidden bg-beige border transition-colors ${
                      activeImage === i
                        ? "border-charcoal"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="lg:sticky lg:top-24">
              <p className="eyebrow mb-2">{product.categoryName}</p>
              <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.08]">
                {product.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4">
                <RatingStars rating={product.rating} count={product.reviewCount} />
                <span className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                  SKU: {activeSku}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-3 pb-5 border-b border-border">
                <span className="text-3xl font-medium text-charcoal">
                  {formatINR(activePrice)}
                </span>
                {product.compareAtPrice > activePrice && (
                  <>
                    <span className="text-base text-taupe line-through">
                      {formatINR(product.compareAtPrice)}
                    </span>
                    <span className="text-xs font-medium text-terracotta-dark">
                      {discount}% off
                    </span>
                  </>
                )}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-taupe">
                {product.description}
              </p>

              {/* Variants */}
              {product.variants?.length > 0 && (
                <div className="mt-6">
                  <p className="label-luxury mb-2.5">
                    Variant:{" "}
                    <span className="text-charcoal font-medium">
                      {selectedVariant?.label}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => {
                      const active = selectedVariant?.id === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={`border px-4 py-2.5 text-xs transition-colors ${
                            active
                              ? "border-charcoal bg-charcoal text-ivory"
                              : "border-border bg-cream text-charcoal hover:border-charcoal"
                          }`}
                        >
                          {v.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Stock status */}
              <div className="mt-4 flex items-center gap-2 text-xs">
                <span
                  className={`h-2 w-2 rounded-full ${
                    activeStock > 5
                      ? "bg-olive"
                      : activeStock > 0
                      ? "bg-amber-600"
                      : "bg-red-600"
                  }`}
                />
                <span className="text-charcoal">
                  {activeStock > 5
                    ? `In stock (${activeStock} ready to dispatch)`
                    : activeStock > 0
                    ? `Low stock — only ${activeStock} left`
                    : "Currently sold out"}
                </span>
              </div>

              {/* Quantity & Actions */}
              <div className="mt-6 space-y-3">
                <div className="flex items-stretch gap-3">
                  <div className="flex items-center border border-border bg-cream">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-3.5 py-3 text-charcoal hover:bg-beige transition-colors"
                    >
                      <FiMinus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm flex items-center justify-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(activeStock || 10, q + 1))
                      }
                      aria-label="Increase quantity"
                      className="px-3.5 py-3 text-charcoal hover:bg-beige transition-colors"
                    >
                      <FiPlus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(false)}
                    disabled={activeStock <= 0}
                    className="btn-primary flex-1"
                  >
                    <FiShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const added = toggleWishlist(product.id);
                      addToast(
                        added ? "Saved to wishlist" : "Removed from wishlist",
                        added ? "success" : "info"
                      );
                    }}
                    aria-label="Toggle wishlist"
                    className="flex w-[50px] items-center justify-center border border-border bg-cream hover:border-charcoal transition-colors"
                  >
                    {isWishlisted ? (
                      <FaHeart className="h-4 w-4 text-terracotta" />
                    ) : (
                      <FiHeart className="h-4 w-4 text-charcoal" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  disabled={activeStock <= 0}
                  className="btn-secondary w-full"
                >
                  Buy Now (Demo Checkout)
                </button>
              </div>

              {/* Specs snapshot */}
              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-border py-5 text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-taupe">
                    Material
                  </span>
                  <span className="mt-0.5 block text-charcoal font-medium">
                    {product.material}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-taupe">
                    Dimensions
                  </span>
                  <span className="mt-0.5 block text-charcoal font-medium">
                    {product.dimensions || "Standard"}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-taupe">
                    Weight
                  </span>
                  <span className="mt-0.5 block text-charcoal font-medium">
                    {product.weight || "1.5 kg"}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-taupe">
                    Subcategory
                  </span>
                  <span className="mt-0.5 block text-charcoal font-medium">
                    {product.subcategory}
                  </span>
                </div>
              </div>

              {/* PIN code delivery checker */}
              <div className="mt-6">
                <p className="label-luxury mb-2">Check Delivery (Simulated)</p>
                <form onSubmit={handlePinCheck} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit PIN code (e.g. 400050)"
                    className="input-luxury py-2.5 text-xs flex-1"
                  />
                  <button
                    type="submit"
                    className="border border-charcoal px-4 text-[11px] uppercase tracking-[0.14em] hover:bg-charcoal hover:text-ivory transition-colors"
                  >
                    Check
                  </button>
                </form>
                {pinResult && (
                  <p
                    className={`mt-2 text-xs ${
                      pinResult.valid ? "text-olive" : "text-red-700"
                    }`}
                  >
                    {pinResult.message}
                  </p>
                )}
              </div>

              {/* Service guarantees */}
              <div className="mt-6 space-y-2.5 text-xs text-taupe">
                <div className="flex items-center gap-3">
                  <FiTruck className="h-4 w-4 text-terracotta shrink-0" />
                  <span>Complimentary insured shipping above ₹1,999</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiRefreshCw className="h-4 w-4 text-terracotta shrink-0" />
                  <span>14-day hassle-free return policy (demo terms)</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiShield className="h-4 w-4 text-terracotta shrink-0" />
                  <span>Quality inspected at our Jaipur & Mumbai ateliers</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Tabs */}
        <div className="mt-16 border-t border-border pt-10">
          <div className="flex flex-wrap gap-8 border-b border-border pb-4 mb-8">
            {[
              { id: "highlights", label: "Highlights" },
              { id: "care", label: "Care Instructions" },
              { id: "shipping", label: "Shipping & Returns" },
              { id: "reviews", label: `Reviews (${productReviews.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs uppercase tracking-[0.16em] pb-1 transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? "border-charcoal text-charcoal font-medium"
                    : "border-transparent text-taupe hover:text-charcoal"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "highlights" && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl text-sm text-charcoal">
              {(product.highlights || []).map((h, i) => (
                <li key={i} className="flex items-start gap-3">
                  <FiCheck className="h-4 w-4 text-terracotta mt-0.5 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === "care" && (
            <p className="max-w-2xl text-sm leading-relaxed text-taupe">
              {product.careInstructions}
            </p>
          )}

          {activeTab === "shipping" && (
            <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-taupe">
              <p>
                Orders are dispatched within 2–3 business days in plastic-free
                protective packaging. Standard delivery takes 3–7 business days
                across India depending on PIN code.
              </p>
              <p>
                Eligible unopened items may be returned within 14 days of
                delivery. All policies shown here are simulated for this
                frontend demonstration.
              </p>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                  Sample customer reviews (demonstration data)
                </p>
                {productReviews.length === 0 ? (
                  <p className="text-sm text-taupe">No reviews yet.</p>
                ) : (
                  productReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="border border-border bg-cream p-6"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <RatingStars rating={rev.rating} size="xs" />
                        <span className="text-[11px] text-taupe">
                          {rev.date}
                        </span>
                      </div>
                      <h4 className="mt-3 font-serif text-xl text-charcoal">
                        {rev.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-taupe">
                        {rev.comment}
                      </p>
                      <p className="mt-3 text-[11px] font-medium text-charcoal">
                        {rev.author} · {rev.city}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <div className="lg:col-span-5">
                <form
                  onSubmit={handleReviewSubmit}
                  className="border border-border bg-cream p-6 space-y-4"
                >
                  <h3 className="font-serif text-2xl text-charcoal">
                    Write a Sample Review
                  </h3>
                  <div>
                    <label className="label-luxury">Your Name</label>
                    <input
                      type="text"
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      className="input-luxury py-2.5"
                      placeholder="e.g. Rohan M."
                    />
                  </div>
                  <div>
                    <label className="label-luxury">Rating</label>
                    <select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      className="input-luxury py-2.5"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-luxury">Headline</label>
                    <input
                      type="text"
                      value={revTitle}
                      onChange={(e) => setRevTitle(e.target.value)}
                      className="input-luxury py-2.5"
                      placeholder="Short summary"
                    />
                  </div>
                  <div>
                    <label className="label-luxury">Review</label>
                    <textarea
                      rows={3}
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      className="input-luxury py-2.5"
                      placeholder="Share your thoughts..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-3">
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Frequently Bought Together */}
        {freqBought.length > 0 && (
          <div className="mt-20 border-t border-border pt-14">
            <p className="eyebrow mb-2">Curated Pairings</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-8">
              Frequently Styled Together
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {freqBought.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20 border-t border-border pt-14">
            <p className="eyebrow mb-2">More in {product.categoryName}</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-8">
              You May Also Love
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <div className="mt-20 border-t border-border pt-14">
            <p className="eyebrow mb-2">Your History</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mb-8">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Mobile Sticky Add to Bag */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-border bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[11px] text-taupe truncate max-w-[160px]">
            {product.name}
          </p>
          <p className="text-sm font-medium text-charcoal">
            {formatINR(activePrice)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleAddToCart(false)}
          disabled={activeStock <= 0}
          className="btn-primary py-2.5 px-5 text-[11px]"
        >
          Add to Bag
        </button>
      </div>

      {/* Fullscreen Viewer */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-charcoal/95 p-6"
            onClick={() => setFullscreen(false)}
          >
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen"
              className="absolute right-6 top-6 text-ivory hover:text-sand"
            >
              <FiX className="h-7 w-7" />
            </button>
            <img
              src={product.images?.[activeImage] || product.images?.[0]}
              alt={product.name}
              className="max-h-[88vh] max-w-[92vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
