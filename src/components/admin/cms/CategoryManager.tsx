"use client";

import { useState, useTransition } from "react";
import { saveCategoryAction, deleteCategoryAction } from "@/app/actions/cms";
import type { Category } from "@/types/cms";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/admin/ImageUploader";

export function CategoryManager({ initial }: { initial: Category[] }) {
  const [categories, setCategories] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    imageUrl: "",
  });

  const handleCreate = () => {
    startTransition(async () => {
      await saveCategoryAction(null, {
        name: form.name,
        slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-"),
        description: form.description,
        imageUrl: form.imageUrl,
      });
      window.location.reload();
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this category?")) return;
    startTransition(async () => {
      await deleteCategoryAction(id);
      setCategories((c) => c.filter((x) => x.id !== id));
    });
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest">Add category</h2>
        <Input
          label="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Slug"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
        />
        <Input
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <ImageUploader
          images={
            form.imageUrl ? [{ url: form.imageUrl, alt: form.name }] : []
          }
          onChange={(images) =>
            setForm({ ...form, imageUrl: images[0]?.url ?? "" })
          }
          productName={form.name || "Category"}
        />
        <Button onClick={handleCreate} disabled={pending || !form.name}>
          Add category
        </Button>
      </section>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-stone-100 bg-stone-50 text-xs uppercase tracking-widest text-stone-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id} className="border-b border-stone-50">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-stone-500">{c.slug}</td>
                <td className="px-4 py-3 text-right">
                  {!c.id.startsWith("default-") ? (
                    <button
                      type="button"
                      onClick={() => handleDelete(c.id)}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
