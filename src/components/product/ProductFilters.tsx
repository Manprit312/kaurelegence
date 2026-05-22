"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORY_LABELS, CATEGORIES, type Category } from "@/types";

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") as Category | null;
  const currentSort = searchParams.get("sort") ?? "newest";
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";

  const updateParams = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/products?${params.toString()}`);
  };

  return (
    <aside className="space-y-6 rounded-2xl border border-stone-200/80 bg-white/60 p-5">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
          Category
        </h3>
        <ul className="mt-3 space-y-2">
          <li>
            <button
              type="button"
              onClick={() => updateParams("category", null)}
              className={`text-sm ${!currentCategory ? "font-medium text-rose-500" : "text-stone-600 hover:text-rose-500"}`}
            >
              All
            </button>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button
                type="button"
                onClick={() => updateParams("category", c)}
                className={`text-sm ${currentCategory === c ? "font-medium text-rose-500" : "text-stone-600 hover:text-rose-500"}`}
              >
                {CATEGORY_LABELS[c]}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
          Price (₹)
        </h3>
        <div className="mt-3 flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => updateParams("minPrice", e.target.value || null)}
            className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none focus:border-rose-300"
            aria-label="Minimum price"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => updateParams("maxPrice", e.target.value || null)}
            className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm outline-none focus:border-rose-300"
            aria-label="Maximum price"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="sort"
          className="text-xs font-semibold uppercase tracking-widest text-stone-800"
        >
          Sort by
        </label>
        <select
          id="sort"
          value={currentSort}
          onChange={(e) => updateParams("sort", e.target.value)}
          className="mt-3 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:border-rose-300"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
