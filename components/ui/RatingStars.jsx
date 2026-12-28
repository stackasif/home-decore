"use client";

import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

export default function RatingStars({ rating = 5, count = null, size = "sm" }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4;
  const empty = Math.max(0, 5 - full - (half ? 1 : 0));
  const iconClass = size === "xs" ? "h-2.5 w-2.5" : "h-3 w-3";

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 text-terracotta" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: full }).map((_, i) => (
          <FaStar key={`f-${i}`} className={iconClass} />
        ))}
        {half && <FaStarHalfAlt className={iconClass} />}
        {Array.from({ length: empty }).map((_, i) => (
          <FaRegStar key={`e-${i}`} className={iconClass} />
        ))}
      </div>
      {count !== null && (
        <span className="text-[11px] text-taupe">({count})</span>
      )}
    </div>
  );
}
