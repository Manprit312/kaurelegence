import type { Database, DbOrder, DbProduct, DbUser } from "@/lib/supabase/database.types";
import type { Order, Product, User } from "@/types";

export function mapProduct(row: DbProduct): Product {
  return {
    _id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    price: Number(row.price),
    compareAtPrice: row.compare_at_price
      ? Number(row.compare_at_price)
      : undefined,
    category: row.category,
    categoryId: row.category_id ?? undefined,
    inventoryQuantity: row.inventory_quantity ?? 0,
    images: row.images ?? [],
    sizes: row.sizes ?? [],
    colors: row.colors ?? [],
    fabric: row.fabric ?? undefined,
    featured: row.featured,
    inStock: row.in_stock,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    tags: row.tags ?? [],
    createdAt: row.created_at,
  };
}

export function mapOrder(row: DbOrder): Order {
  return {
    _id: row.id,
    userId: row.user_id ?? row.profile_id ?? "",
    orderNumber: row.order_number,
    items: row.items,
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    total: Number(row.total),
    status: row.status,
    shippingAddress: row.shipping_address,
    razorpayOrderId: row.razorpay_order_id ?? undefined,
    razorpayPaymentId: row.razorpay_payment_id ?? undefined,
    trackingNumber: row.tracking_number ?? undefined,
    trackingUrl: row.tracking_url ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapUser(row: DbUser): User {
  return {
    _id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    phone: row.phone ?? undefined,
    addresses: row.addresses ?? [],
  };
}

export function seedProductToRow(
  p: ReturnType<typeof import("@/data/seed-products").getSeedProducts>[number]
): Database["public"]["Tables"]["products"]["Insert"] {
  return {
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    compare_at_price: p.compareAtPrice ?? null,
    category: p.category,
    images: p.images,
    sizes: p.sizes,
    colors: p.colors,
    fabric: p.fabric ?? null,
    featured: p.featured,
    in_stock: p.inStock,
    rating: p.rating,
    review_count: p.reviewCount,
    tags: p.tags,
  };
}
