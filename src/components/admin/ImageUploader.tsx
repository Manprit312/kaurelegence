"use client";

import Image from "next/image";
import { useId, useState, useRef } from "react";
import { Upload, X, Link as LinkIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

interface ImageUploaderProps {
  images: ProductImage[];
  onChange: (images: ProductImage[]) => void;
  productName?: string;
  /** When 1, each upload replaces the image instead of appending */
  maxImages?: number;
}

export function ImageUploader({
  images,
  onChange,
  productName = "Product",
  maxImages,
}: ImageUploaderProps) {
  const inputId = useId();
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    setError("");

    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append("files", f));

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");

      const newImages: ProductImage[] = (data.urls as string[]).map((url) => ({
        url,
        alt: productName,
      }));
      if (maxImages === 1) {
        onChange(newImages.slice(0, 1));
      } else {
        onChange([...images, ...newImages].slice(0, maxImages ?? Infinity));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const addUrl = () => {
    const url = urlInput.trim();
    if (!url) return;
    try {
      new URL(url);
      if (maxImages === 1) {
        onChange([{ url, alt: productName }]);
      } else {
        onChange([...images, { url, alt: productName }].slice(0, maxImages ?? Infinity));
      }
      setUrlInput("");
      setError("");
    } catch {
      setError("Enter a valid image URL");
    }
  };

  const remove = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {images.map((img, i) => (
          <div
            key={`${img.url}-${i}`}
            className="relative h-24 w-20 overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200"
          >
            <Image src={img.url} alt={img.alt} fill className="object-cover" sizes="80px" />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute right-1 top-1 rounded-full bg-stone-900/70 p-1 text-white hover:bg-stone-900"
              aria-label={`Remove image ${i + 1}`}
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>

      <div
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-200 bg-stone-50 px-4 py-8 transition-colors",
          uploading && "border-[#b76e79] bg-[#faf8f5]"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple={maxImages !== 1}
          className="sr-only"
          id={inputId}
          onChange={(e) => handleFiles(e.target.files)}
        />
        <label
          htmlFor={inputId}
          className="flex cursor-pointer flex-col items-center gap-2 text-center"
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-[#b76e79]" aria-hidden />
          ) : (
            <Upload className="h-8 w-8 text-stone-400" aria-hidden />
          )}
          <span className="text-sm font-medium text-stone-700">
            {uploading ? "Uploading…" : "Upload images"}
          </span>
          <span className="text-xs text-stone-500">PNG, JPG, WebP up to 5MB each</span>
        </label>
      </div>

      <div className="flex gap-2">
        <input
          type="url"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Or paste image URL"
          className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#b76e79]"
        />
        <button
          type="button"
          onClick={addUrl}
          className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-4 py-2 text-sm hover:bg-stone-50"
        >
          <LinkIcon className="h-4 w-4" aria-hidden />
          Add
        </button>
      </div>

      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      {images.length === 0 ? (
        <p className="text-xs text-stone-500">At least one image is required</p>
      ) : null}
    </div>
  );
}
