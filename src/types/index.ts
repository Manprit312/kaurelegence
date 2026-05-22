/** Legacy slugs — prefer categories from Supabase CMS */
export const CATEGORIES = [
  "sarees",
  "suits",
  "kurtis",
  "lehengas",
  "dupattas",
] as const;

export type ProductCategorySlug = (typeof CATEGORIES)[number] | string;

/** @deprecated Prefer Category from @/types/cms for CMS-driven categories */
export type Category = ProductCategorySlug;

export const CATEGORY_LABELS: Record<string, string> = {
  sarees: "Sarees",
  suits: "Suits",
  kurtis: "Kurtis",
  lehengas: "Lehengas",
  dupattas: "Dupattas",
};

export type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface ProductImage {
  url: string;
  alt: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  categoryId?: string;
  inventoryQuantity?: number;
  images: ProductImage[];
  sizes: string[];
  colors: string[];
  fabric?: string;
  featured: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  createdAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  phone?: string;
  addresses?: Address[];
}

export interface Address {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
}

export interface Order {
  _id: string;
  userId: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "newest" | "price-asc" | "price-desc" | "popular";
  featured?: boolean;
}
