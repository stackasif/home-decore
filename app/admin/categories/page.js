"use client";

import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { useStoreData } from "@/store/storeDataStore";
import { useUIStore } from "@/store/uiStore";

export default function AdminCategoriesPage() {
  const categories = useStoreData((s) => s.categories);
  const addCategory = useStoreData((s) => s.addCategory);
  const deleteCategory = useStoreData((s) => s.deleteCategory);
  const updateCategory = useStoreData((s) => s.updateCategory);
  const addToast = useUIStore((s) => s.addToast);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [subList, setSubList] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCategory({
      name: name.trim(),
      shortName: name.trim(),
      description: description.trim() || "Curated decor category.",
      subcategories: subList
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      featured: false,
    });
    setName("");
    setDescription("");
    setSubList("");
    addToast("Category added to catalog.");
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow mb-1 text-terracotta-dark">Taxonomy</p>
        <h1 className="font-serif text-4xl text-charcoal">
          Categories ({categories.length})
        </h1>
      </div>

      <form
        onSubmit={handleAdd}
        className="border border-border bg-ivory p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
      >
        <div className="md:col-span-3">
          <label className="label-luxury">Category Name *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sculptural Objects"
            className="input-luxury py-2.5"
          />
        </div>
        <div className="md:col-span-4">
          <label className="label-luxury">Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short editorial description"
            className="input-luxury py-2.5"
          />
        </div>
        <div className="md:col-span-3">
          <label className="label-luxury">Subcategories (comma-sep)</label>
          <input
            value={subList}
            onChange={(e) => setSubList(e.target.value)}
            placeholder="Stone, Brass, Wood"
            className="input-luxury py-2.5"
          />
        </div>
        <div className="md:col-span-2">
          <button type="submit" className="btn-primary w-full py-2.5">
            <FiPlus className="h-4 w-4" /> Add
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <div key={cat.id} className="border border-border bg-ivory overflow-hidden flex flex-col">
            <div className="h-36 overflow-hidden bg-beige relative">
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  updateCategory(cat.id, { featured: !cat.featured });
                  addToast("Updated featured status.");
                }}
                className={`absolute left-3 top-3 px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                  cat.featured ? "bg-terracotta text-ivory" : "bg-ivory/90 text-charcoal"
                }`}
              >
                {cat.featured ? "Featured" : "Standard"}
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-xl text-charcoal">{cat.name}</h2>
                <p className="text-[11px] text-taupe mt-1 line-clamp-2">
                  {cat.description}
                </p>
                <p className="text-[10px] text-taupe mt-2">
                  {(cat.subcategories || []).join(" · ")}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px]">
                <span className="text-taupe">/{cat.slug}</span>
                <button
                  type="button"
                  onClick={() => {
                    deleteCategory(cat.id);
                    addToast("Category removed", "info");
                  }}
                  className="text-taupe hover:text-red-700 inline-flex items-center gap-1"
                >
                  <FiTrash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
