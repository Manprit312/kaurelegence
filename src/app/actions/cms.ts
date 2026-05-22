"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/require-admin";
import { upsertSiteSetting } from "@/lib/cms/site-settings";
import { upsertHomepageSection } from "@/lib/cms/homepage";
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/lib/cms/categories";
import {
  createBanner,
  updateBanner,
  deleteBanner,
  upsertBannerByPlacement,
} from "@/lib/cms/banners";
import type { Banner } from "@/types/cms";
import type {
  FooterSettings,
  HeaderSettings,
  SeoSettings,
} from "@/types/cms";

function revalidateStorefront() {
  revalidatePath("/");
  revalidatePath("/products");
}

export async function saveHeaderSettings(data: HeaderSettings) {
  await requireAdmin();
  await upsertSiteSetting("header", data);
  revalidateStorefront();
  return { success: true };
}

export async function saveFooterSettings(data: FooterSettings) {
  await requireAdmin();
  await upsertSiteSetting("footer", data);
  revalidateStorefront();
  return { success: true };
}

export async function saveSeoSettings(data: SeoSettings) {
  await requireAdmin();
  await upsertSiteSetting("seo", data);
  revalidateStorefront();
  return { success: true };
}

export async function saveHomepageSection(
  sectionKey: string,
  content: Record<string, unknown>,
  title?: string | null
) {
  await requireAdmin();
  await upsertHomepageSection(sectionKey, { content, title });
  revalidatePath("/", "layout");
  revalidatePath("/");
  return { success: true };
}

export async function saveCategoryAction(
  id: string | null,
  data: {
    name: string;
    slug: string;
    description?: string;
    imageUrl?: string;
    sortOrder?: number;
    isActive?: boolean;
  }
) {
  await requireAdmin();
  if (id && !id.startsWith("default-")) {
    await updateCategory(id, {
      name: data.name,
      slug: data.slug,
      description: data.description ?? null,
      imageUrl: data.imageUrl ?? null,
      sortOrder: data.sortOrder,
      isActive: data.isActive,
    });
  } else {
    await createCategory(data);
  }
  revalidateStorefront();
  return { success: true };
}

export async function deleteCategoryAction(id: string) {
  await requireAdmin();
  if (id.startsWith("default-")) return { success: false };
  await deleteCategory(id);
  revalidateStorefront();
  return { success: true };
}

export async function saveBannerAction(
  id: string | null,
  data: {
    title: string;
    subtitle?: string | null;
    imageUrl: string;
    imageAlt?: string | null;
    ctaLabel?: string | null;
    ctaHref?: string | null;
    placement: "hero" | "festive" | "promo";
    isActive?: boolean;
    sortOrder?: number;
  }
): Promise<{ success: true; banner: Banner } | { error: string }> {
  await requireAdmin();

  if (!data.imageUrl?.trim()) {
    return { error: "Upload an image before saving." };
  }

  const payload = {
    title: data.title,
    subtitle: data.subtitle ?? null,
    imageUrl: data.imageUrl,
    imageAlt: data.imageAlt ?? null,
    ctaLabel: data.ctaLabel ?? null,
    ctaHref: data.ctaHref ?? null,
    placement: data.placement,
    isActive: data.isActive ?? true,
    sortOrder: data.sortOrder ?? 0,
  };

  let banner: Banner;
  if (id && !id.startsWith("default-")) {
    banner = await updateBanner(id, payload);
  } else if (data.placement === "festive") {
    banner = await upsertBannerByPlacement("festive", payload);
  } else {
    banner = await createBanner(payload);
  }

  revalidatePath("/", "layout");
  revalidatePath("/");
  return { success: true, banner };
}

export async function deleteBannerAction(id: string) {
  await requireAdmin();
  if (id.startsWith("default-")) return { success: false };
  await deleteBanner(id);
  revalidatePath("/");
  return { success: true };
}

