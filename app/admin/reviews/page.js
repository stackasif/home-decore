"use client";

import { FiTrash2, FiCheck, FiEyeOff } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import RatingStars from "@/components/ui/RatingStars";

export default function AdminReviewsPage() {
  const reviews = useStoreData((s) => s.reviews);
  const updateReviewStatus = useStoreData((s) => s.updateReviewStatus);
  const deleteReview = useStoreData((s) => s.deleteReview);
  const addToast = useUIStore((s) => s.addToast);

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow mb-1 text-terracotta-dark">Moderation (Sample Data)</p>
        <h1 className="font-serif text-4xl text-charcoal">
          Reviews ({reviews.length})
        </h1>
      </div>

      <div className="space-y-4">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="border border-border bg-ivory p-5 flex flex-col sm:flex-row justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <RatingStars rating={r.rating} size="xs" />
                <span className="text-[11px] text-taupe">{r.productName}</span>
                <span
                  className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                    r.status === "approved"
                      ? "bg-emerald-50 text-emerald-800"
                      : r.status === "pending"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-stone-200 text-stone-700"
                  }`}
                >
                  {r.status}
                </span>
              </div>
              <h3 className="font-serif text-xl text-charcoal">{r.title}</h3>
              <p className="text-xs text-taupe max-w-2xl">{r.comment}</p>
              <p className="text-[11px] text-charcoal font-medium">
                {r.author} · {r.city} · {r.date}
              </p>
            </div>
            <div className="flex sm:flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  updateReviewStatus(r.id, "approved");
                  addToast("Review approved.");
                }}
                className="inline-flex items-center justify-center gap-1.5 border border-border px-3 py-1.5 text-[11px] hover:border-olive hover:text-olive"
              >
                <FiCheck className="h-3.5 w-3.5" /> Approve
              </button>
              <button
                type="button"
                onClick={() => {
                  updateReviewStatus(r.id, "hidden");
                  addToast("Review hidden.", "info");
                }}
                className="inline-flex items-center justify-center gap-1.5 border border-border px-3 py-1.5 text-[11px] hover:border-charcoal"
              >
                <FiEyeOff className="h-3.5 w-3.5" /> Hide
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteReview(r.id);
                  addToast("Review deleted.", "info");
                }}
                className="inline-flex items-center justify-center gap-1.5 border border-border px-3 py-1.5 text-[11px] hover:border-red-700 hover:text-red-700"
              >
                <FiTrash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
