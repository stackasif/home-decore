"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import CatalogView from "@/components/products/CatalogView";

export default function CategoryPage({ params }) {
  const { slug } = use(params);
  const categories = useStoreData((s) => s.categories);
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return (
      <div className="container-luxury py-24 text-center">
        <p className="eyebrow mb-3">Category</p>
        <h1 className="font-serif text-4xl mb-4">Collection Not Found</h1>
        <Link href="/shop" className="btn-primary">
          Explore All Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Banner */}
      <section className="relative h-[300px] sm:h-[360px] overflow-hidden bg-charcoal flex items-end">
        <img
          src={category.banner || category.image}
          alt={category.name}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent" />
        <div className="container-luxury relative z-10 pb-10 sm:pb-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-ivory/75 mb-3"
          >
            <Link href="/" className="hover:text-ivory">
              Home
            </Link>
            <FiChevronRight className="h-3 w-3" />
            <Link href="/shop" className="hover:text-ivory">
              Shop
            </Link>
            <FiChevronRight className="h-3 w-3" />
            <span className="text-ivory">{category.shortName}</span>
          </nav>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory">
            {category.name}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ivory/85 leading-relaxed">
            {category.description}
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="container-luxury py-20 text-center text-sm text-taupe">
            Loading category...
          </div>
        }
      >
        <CatalogView fixedCategory={category.slug} />
      </Suspense>
    </div>
  );
}
