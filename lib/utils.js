import clsx from "clsx";

export function cn(...inputs) {
  return clsx(inputs);
}

/**
 * Format a number in Indian Rupees (₹)
 */
export function formatINR(amount = 0) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);
}

/**
 * Calculate discount percentage between compareAtPrice and price
 */
export function getDiscountPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/**
 * Convert text to URL-friendly slug
 */
export function slugify(text = "") {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/**
 * Format ISO date string nicely for India locale
 */
export function formatDate(dateStr, options = {}) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  }).format(date);
}

/**
 * Filter & sort products from mock catalog
 */
export function filterAndSortProducts(products = [], filters = {}) {
  const {
    search = "",
    category = "",
    subcategory = "",
    collection = "",
    room = "",
    minPrice = 0,
    maxPrice = 200000,
    materials = [],
    colors = [],
    sizes = [],
    inStockOnly = false,
    minRating = 0,
    isNew = false,
    isBestseller = false,
    sort = "featured",
  } = filters;

  const q = search.trim().toLowerCase();

  let list = products.filter((p) => {
    if (p.status === "draft") return false;

    if (q) {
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
      if (!hay.includes(q)) return false;
    }

    if (category && p.categorySlug !== category) return false;
    if (subcategory && slugify(p.subcategory) !== slugify(subcategory))
      return false;
    if (collection && !(p.collections || []).includes(collection)) return false;
    if (room && !(p.rooms || []).includes(room)) return false;

    if (p.price < minPrice || p.price > maxPrice) return false;

    if (materials.length > 0 && !materials.includes(p.material)) return false;

    if (colors.length > 0) {
      const pColors = (p.colors || []).map((c) => c.name.toLowerCase());
      const matches = colors.some((c) => pColors.includes(c.toLowerCase()));
      if (!matches) return false;
    }

    if (sizes.length > 0) {
      const pSizes = (p.sizes || []).map((s) => s.toLowerCase());
      const matches = sizes.some((s) => pSizes.includes(s.toLowerCase()));
      if (!matches) return false;
    }

    if (inStockOnly && p.stock <= 0) return false;
    if (minRating > 0 && p.rating < minRating) return false;
    if (isNew && !p.isNewArrival) return false;
    if (isBestseller && !p.isBestseller) return false;

    return true;
  });

  switch (sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "newest":
      list = [...list].sort(
        (a, b) =>
          new Date(b.createdAt || "2025-01-01") -
          new Date(a.createdAt || "2025-01-01")
      );
      break;
    case "popularity":
      list = [...list].sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
      break;
    case "rating":
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case "featured":
    default:
      list = [...list].sort(
        (a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)
      );
      break;
  }

  return list;
}

/**
 * Calculate cart totals including coupon, shipping & demo GST
 */
export function calculateCartTotals(
  items = [],
  appliedCoupon = null,
  deliveryMethod = "standard",
  settings = { freeShippingThreshold: 1999, standardShipping: 199, expressShipping: 499, taxRate: 12 }
) {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const mrpTotal = items.reduce(
    (sum, item) =>
      sum + Number(item.compareAtPrice || item.price || 0) * Number(item.quantity || 1),
    0
  );

  const productSavings = Math.max(0, mrpTotal - subtotal);

  let couponDiscount = 0;
  let freeShipFromCoupon = false;

  if (appliedCoupon && appliedCoupon.isActive) {
    const minAmount = appliedCoupon.minOrderAmount || 0;
    if (subtotal >= minAmount) {
      if (appliedCoupon.type === "percentage") {
        const raw = (subtotal * appliedCoupon.value) / 100;
        couponDiscount = appliedCoupon.maxDiscount
          ? Math.min(raw, appliedCoupon.maxDiscount)
          : raw;
      } else if (appliedCoupon.type === "fixed") {
        couponDiscount = Math.min(appliedCoupon.value, subtotal);
      } else if (appliedCoupon.type === "shipping") {
        freeShipFromCoupon = true;
      }
    }
  }

  couponDiscount = Math.round(couponDiscount);

  const taxableBase = Math.max(0, subtotal - couponDiscount);

  let shipping = 0;
  if (items.length > 0) {
    if (deliveryMethod === "express") {
      shipping = settings.expressShipping ?? 499;
    } else if (freeShipFromCoupon || taxableBase >= (settings.freeShippingThreshold ?? 1999)) {
      shipping = 0;
    } else {
      shipping = settings.standardShipping ?? 199;
    }
  }

  const taxRate = settings.taxRate ?? 12;
  const tax = Math.round((taxableBase * taxRate) / 100);
  const total = taxableBase + shipping + tax;

  return {
    subtotal,
    mrpTotal,
    productSavings,
    couponDiscount,
    shipping,
    tax,
    taxRate,
    total,
    itemCount: items.reduce((sum, item) => sum + Number(item.quantity || 1), 0),
    freeShippingRemaining: Math.max(
      0,
      (settings.freeShippingThreshold ?? 1999) - taxableBase
    ),
  };
}

/**
 * Simulated PIN code delivery checker for India
 */
export function checkPincodeDelivery(pincode = "") {
  const clean = pincode.replace(/\D/g, "");
  if (clean.length !== 6) {
    return { valid: false, message: "Please enter a valid 6-digit Indian PIN code." };
  }
  const firstDigit = clean[0];
  if (!["1", "2", "3", "4", "5", "6", "7", "8"].includes(firstDigit)) {
    return {
      valid: false,
      message: "Demo check: Delivery is currently unavailable for this PIN code.",
    };
  }
  const days = ["1", "4", "5", "6"].includes(firstDigit) ? "3–5 business days" : "5–7 business days";
  const cod = ["1", "2", "3", "4", "5", "6"].includes(firstDigit);
  return {
    valid: true,
    pincode: clean,
    estimatedDays: days,
    codAvailable: cod,
    freeShipping: true,
    message: `Delivery available in ${days}${cod ? " · Cash on Delivery eligible" : ""}. (Simulated)`,
  };
}

export const ORDER_STATUSES = [
  "Pending",
  "Payment Pending",
  "Confirmed",
  "Processing",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
  "Return Requested",
  "Returned",
  "Refunded",
];

export const STATUS_COLORS = {
  Pending: "bg-beige text-charcoal",
  "Payment Pending": "bg-amber-100 text-amber-800",
  Confirmed: "bg-stone-200 text-charcoal",
  Processing: "bg-blue-50 text-blue-800",
  Packed: "bg-indigo-50 text-indigo-800",
  Shipped: "bg-sky-50 text-sky-800",
  "Out for Delivery": "bg-teal-50 text-teal-800",
  Delivered: "bg-emerald-50 text-emerald-800",
  Cancelled: "bg-red-50 text-red-700",
  "Return Requested": "bg-orange-50 text-orange-800",
  Returned: "bg-stone-200 text-stone-700",
  Refunded: "bg-purple-50 text-purple-800",
};

export function generateDemoOrderId() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `AH-${num}`;
}

export function getLocalStorageItem(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
