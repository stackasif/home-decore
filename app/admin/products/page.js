"use client";

import { useState, useMemo } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiX } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";
import { formatINR } from "@/lib/utils";

const EMPTY_FORM = {
  name: "",
  sku: "",
  categorySlug: "vases-ceramics",
  subcategory: "Stoneware Vases",
  price: 2999,
  compareAtPrice: 3699,
  stock: 10,
  material: "Stoneware",
  dimensions: "25 × 15 cm",
  weight: "1.2 kg",
  description: "",
  status: "published",
  isFeatured: false,
  isBestseller: false,
  isNewArrival: true,
  imageUrl:
    "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=1000&q=85",
};

export default function AdminProductsPage() {
  const products = useStoreData((s) => s.products);
  const categories = useStoreData((s) => s.categories);
  const addProduct = useStoreData((s) => s.addProduct);
  const updateProduct = useStoreData((s) => s.updateProduct);
  const deleteProduct = useStoreData((s) => s.deleteProduct);
  const addToast = useUIStore((s) => s.addToast);

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
    );
  }, [products, query]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      sku: p.sku,
      categorySlug: p.categorySlug,
      subcategory: p.subcategory || "",
      price: p.price,
      compareAtPrice: p.compareAtPrice || p.price,
      stock: p.stock,
      material: p.material || "",
      dimensions: p.dimensions || "",
      weight: p.weight || "",
      description: p.description || "",
      status: p.status || "published",
      isFeatured: Boolean(p.isFeatured),
      isBestseller: Boolean(p.isBestseller),
      isNewArrival: Boolean(p.isNewArrival),
      imageUrl: p.images?.[0] || EMPTY_FORM.imageUrl,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.sku.trim()) {
      addToast("Product name and SKU are required.", "error");
      return;
    }
    const payload = {
      ...form,
      images: [form.imageUrl || EMPTY_FORM.imageUrl],
    };
    if (editingId) {
      updateProduct(editingId, payload);
      addToast("Product updated in local catalog.");
    } else {
      addProduct(payload);
      addToast("New product created & live on storefront!");
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1 text-terracotta-dark">Catalog Management</p>
          <h1 className="font-serif text-4xl text-charcoal">
            Products ({products.length})
          </h1>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary py-2.5">
          <FiPlus className="h-4 w-4" /> Add Product
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-taupe" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by product name, SKU, or category..."
          className="input-luxury pl-10 py-2.5"
        />
      </div>

      {/* Table */}
      <div className="border border-border bg-ivory overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border bg-beige/45 text-[10px] uppercase tracking-[0.14em] text-taupe">
              <th className="px-4 py-3.5">Product</th>
              <th className="px-4 py-3.5">SKU</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Price</th>
              <th className="px-4 py-3.5">Stock</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-border/60 last:border-0 hover:bg-cream/70">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images?.[0]}
                      alt={p.name}
                      className="h-11 w-9 object-cover bg-beige shrink-0"
                    />
                    <div>
                      <p className="font-medium text-charcoal">{p.name}</p>
                      <div className="flex gap-1.5 mt-0.5">
                        {p.isBestseller && (
                          <span className="text-[9px] uppercase bg-beige px-1.5 py-0.5">
                            Bestseller
                          </span>
                        )}
                        {p.isNewArrival && (
                          <span className="text-[9px] uppercase bg-sand/40 px-1.5 py-0.5">
                            New
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-taupe">{p.sku}</td>
                <td className="px-4 py-3 text-taupe">{p.categoryName}</td>
                <td className="px-4 py-3 font-medium">{formatINR(p.price)}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      p.stock <= 5 ? "text-terracotta-dark font-medium" : "text-olive"
                    }
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() =>
                      updateProduct(p.id, {
                        status: p.status === "draft" ? "published" : "draft",
                      })
                    }
                    className={`px-2.5 py-1 text-[10px] uppercase tracking-wider ${
                      p.status === "draft"
                        ? "bg-stone-200 text-stone-700"
                        : "bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {p.status || "published"}
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      aria-label="Edit"
                      className="p-1.5 text-charcoal hover:text-terracotta-dark"
                    >
                      <FiEdit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteProduct(p.id);
                        addToast("Product deleted from demo catalog.", "info");
                      }}
                      aria-label="Delete"
                      className="p-1.5 text-taupe hover:text-red-700"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-charcoal/60 p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-ivory border border-border p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
              <h2 className="font-serif text-3xl">
                {editingId ? "Edit Product" : "Create New Product"}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-luxury">Product Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-luxury py-2.5"
                  />
                </div>
                <div>
                  <label className="label-luxury">SKU *</label>
                  <input
                    required
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="input-luxury py-2.5"
                  />
                </div>
                <div>
                  <label className="label-luxury">Category</label>
                  <select
                    value={form.categorySlug}
                    onChange={(e) =>
                      setForm({ ...form, categorySlug: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-luxury">Subcategory</label>
                  <input
                    value={form.subcategory}
                    onChange={(e) =>
                      setForm({ ...form, subcategory: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                </div>
                <div>
                  <label className="label-luxury">Price (INR)</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="input-luxury py-2.5"
                  />
                </div>
                <div>
                  <label className="label-luxury">Compare-At Price</label>
                  <input
                    type="number"
                    value={form.compareAtPrice}
                    onChange={(e) =>
                      setForm({ ...form, compareAtPrice: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                </div>
                <div>
                  <label className="label-luxury">Stock</label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="input-luxury py-2.5"
                  />
                </div>
                <div>
                  <label className="label-luxury">Material</label>
                  <input
                    value={form.material}
                    onChange={(e) =>
                      setForm({ ...form, material: e.target.value })
                    }
                    className="input-luxury py-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="label-luxury">Image URL</label>
                <input
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                  className="input-luxury py-2.5"
                />
              </div>

              <div>
                <label className="label-luxury">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="input-luxury py-2.5"
                />
              </div>

              <div className="flex flex-wrap gap-5 pt-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm({ ...form, isFeatured: e.target.checked })
                    }
                    className="accent-charcoal"
                  />
                  Featured
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isBestseller}
                    onChange={(e) =>
                      setForm({ ...form, isBestseller: e.target.checked })
                    }
                    className="accent-charcoal"
                  />
                  Bestseller
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isNewArrival}
                    onChange={(e) =>
                      setForm({ ...form, isNewArrival: e.target.checked })
                    }
                    className="accent-charcoal"
                  />
                  New Arrival
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary py-2.5"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary py-2.5">
                  {editingId ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
