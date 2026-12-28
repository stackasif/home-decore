"use client";

import { use } from "react";
import ProductDetailClient from "@/components/products/ProductDetailClient";

export default function ProductPage({ params }) {
  const { slug } = use(params);
  return <ProductDetailClient slug={slug} />;
}
