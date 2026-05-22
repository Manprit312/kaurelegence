"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUploader } from "./ImageUploader";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/types";
import type { Category } from "@/types/cms";

export interface ProductFormValues {
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  inventoryQuantity?: number;
  images: Product["images"];
  sizes: string[];
  colors: string[];
  fabric?: string;
  featured: boolean;
  inStock: boolean;
  tags: string[];
}

interface ProductFormProps {
  initial?: Partial<ProductFormValues>;
  productId?: string;
  mode: "create" | "edit";
  categories?: Category[];
}

const defaultValues: ProductFormValues = {
  name: "",
  description: "",
  price: 0,
  category: "sarees",
  images: [],
  sizes: ["Free Size"],
  colors: ["Default"],
  fabric: "",
  featured: false,
  inStock: true,
  tags: [],
};

export function ProductForm({
  initial,
  productId,
  mode,
  categories = [],
}: ProductFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<ProductFormValues>({
    ...defaultValues,
    ...initial,
  });
  const [sizesText, setSizesText] = useState(
    (initial?.sizes ?? defaultValues.sizes).join(", ")
  );
  const [colorsText, setColorsText] = useState(
    (initial?.colors ?? defaultValues.colors).join(", ")
  );
  const [tagsText, setTagsText] = useState(
    (initial?.tags ?? []).join(", ")
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const description = values.description.trim();
    const price = Number(values.price);

    if (description.length < 10) {
      setError("Description must be at least 10 characters");
      setLoading(false);
      return;
    }
    if (!price || price <= 0 || Number.isNaN(price)) {
      setError("Enter a valid price greater than 0");
      setLoading(false);
      return;
    }
    if (!values.images.length) {
      setError("Add at least one image");
      setLoading(false);
      return;
    }
    if (!sizesText.trim() || !colorsText.trim()) {
      setError("Sizes and colors are required");
      setLoading(false);
      return;
    }

    const payload = {
      name: values.name.trim(),
      description,
      price,
      category: values.category,
      inventoryQuantity: values.inventoryQuantity ?? 0,
      images: values.images,
      sizes: sizesText.split(",").map((s) => s.trim()).filter(Boolean),
      colors: colorsText.split(",").map((c) => c.trim()).filter(Boolean),
      tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean),
      fabric: values.fabric?.trim() || undefined,
      featured: values.featured,
      inStock: values.inStock,
      ...(values.compareAtPrice && values.compareAtPrice > 0
        ? { compareAtPrice: values.compareAtPrice }
        : {}),
    };

    try {
      const url =
        mode === "create"
          ? "/api/products"
          : `/api/products/${productId}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        const errMsg =
          typeof data.error === "string"
            ? data.error
            : data.details
              ? Object.entries(data.details.fieldErrors ?? {})
                  .map(([k, v]) => `${k}: ${(v as string[])?.join(", ")}`)
                  .filter(Boolean)
                  .join(" · ")
              : "Failed to save product";
        throw new Error(errMsg || "Failed");
      }

      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
      {error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <section className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-800">
          Images
        </h2>
        <div className="mt-4">
          <ImageUploader
            images={values.images}
            onChange={(images) => setValues((v) => ({ ...v, images }))}
            productName={values.name || "Product"}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-800">
          Details
        </h2>
        <Input
          label="Product name"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          required
        />
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-600">
            Description
          </label>
          <textarea
            value={values.description}
            onChange={(e) =>
              setValues((v) => ({ ...v, description: e.target.value }))
            }
            rows={4}
            required
            minLength={10}
            placeholder="Describe fabric, occasion, fit, and care (min. 10 characters)…"
            className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-[#b76e79]"
          />
          <p className="mt-1 text-xs text-stone-500">
            {values.description.trim().length}/10 characters minimum
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-600">
              Category
            </label>
            <select
              value={values.category}
              onChange={(e) =>
                setValues((v) => ({
                  ...v,
                  category: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm outline-none focus:border-[#b76e79]"
            >
              {categories.length
                ? categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))
                : (
                    <option value="sarees">Sarees</option>
                  )}
            </select>
          </div>
          <Input
            label="Fabric"
            value={values.fabric ?? ""}
            onChange={(e) => setValues((v) => ({ ...v, fabric: e.target.value }))}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Price (₹)"
            type="number"
            min={1}
            value={values.price || ""}
            onChange={(e) =>
              setValues((v) => ({ ...v, price: Number(e.target.value) }))
            }
            required
          />
          <Input
            label="Compare at price (₹)"
            type="number"
            min={0}
            value={values.compareAtPrice ?? ""}
            onChange={(e) =>
              setValues((v) => ({
                ...v,
                compareAtPrice: e.target.value
                  ? Number(e.target.value)
                  : undefined,
              }))
            }
          />
          <Input
            label="Inventory quantity"
            type="number"
            min={0}
            value={values.inventoryQuantity ?? 0}
            onChange={(e) =>
              setValues((v) => ({
                ...v,
                inventoryQuantity: Number(e.target.value) || 0,
              }))
            }
          />
        </div>
        <Input
          label="Sizes (comma-separated)"
          value={sizesText}
          onChange={(e) => setSizesText(e.target.value)}
          required
        />
        <Input
          label="Colors (comma-separated)"
          value={colorsText}
          onChange={(e) => setColorsText(e.target.value)}
          required
        />
        <Input
          label="Tags (comma-separated)"
          value={tagsText}
          onChange={(e) => setTagsText(e.target.value)}
        />
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={values.featured}
              onChange={(e) =>
                setValues((v) => ({ ...v, featured: e.target.checked }))
              }
              className="rounded border-stone-300"
            />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={values.inStock}
              onChange={(e) =>
                setValues((v) => ({ ...v, inStock: e.target.checked }))
              }
              className="rounded border-stone-300"
            />
            In stock
          </label>
        </div>
      </section>

      <div className="flex gap-3">
        <Button type="submit" loading={loading}>
          {mode === "create" ? "Create product" : "Save changes"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
