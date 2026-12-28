import { Suspense } from "react";
import CatalogView from "@/components/products/CatalogView";

export const metadata = {
  title: "Shop All Decor",
  description:
    "Browse curated wall art, ceramic vases, lighting, wool rugs, decorative mirrors, candles, and accent furniture.",
};

export default function ShopPage() {
  return (
    <div>
      <section className="bg-beige/45 border-b border-border py-14 sm:py-16">
        <div className="container-luxury">
          <p className="eyebrow mb-3">Aurelia Home Catalog</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-charcoal">
            Curated Objects for Living
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-taupe">
            Every piece in our collection is selected for natural materiality,
            quiet proportions, and enduring warmth.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="container-luxury py-20 text-center text-sm text-taupe">
            Loading catalog...
          </div>
        }
      >
        <CatalogView />
      </Suspense>
    </div>
  );
}
