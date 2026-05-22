import { z } from "zod";
import { CATEGORIES } from "@/types";

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(100),
  phone: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const addressSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(10).max(15),
  line1: z.string().min(5),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().min(2),
  pincode: z.string().regex(/^\d{6}$/, "Pincode must be 6 digits"),
});

export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        image: z.string(),
        price: z.number().positive(),
        quantity: z.number().int().positive(),
        size: z.string(),
        color: z.string(),
      })
    )
    .min(1),
  shippingAddress: addressSchema,
});

const productImageSchema = z.object({
  url: z.string().url("Each image must be a valid URL"),
  alt: z.string().min(1, "Image alt text is required"),
});

export const productSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().positive("Price must be greater than 0"),
  compareAtPrice: z.coerce.number().positive().optional(),
  category: z.enum(CATEGORIES, { message: "Select a valid category" }),
  images: z.array(productImageSchema).min(1, "Add at least one image"),
  sizes: z.array(z.string().min(1)).min(1, "Add at least one size"),
  colors: z.array(z.string().min(1)).min(1, "Add at least one color"),
  fabric: z.string().trim().optional(),
  featured: z.boolean().optional(),
  inStock: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export const productUpdateSchema = productSchema.partial().extend({
  name: z.string().trim().min(2, "Name must be at least 2 characters").optional(),
  images: z.array(productImageSchema).min(1, "Add at least one image").optional(),
});

/** Turn Zod flatten() output into readable text for the admin UI */
export function formatValidationErrors(
  flattened: ReturnType<z.ZodError["flatten"]>
): string {
  const parts: string[] = [];

  for (const msg of flattened.formErrors) {
    if (typeof msg === "string" && msg) parts.push(msg);
  }

  for (const [field, messages] of Object.entries(flattened.fieldErrors)) {
    const msgs = Array.isArray(messages) ? messages.filter(Boolean) : [];
    if (msgs.length) {
      const label = field.charAt(0).toUpperCase() + field.slice(1);
      parts.push(`${label}: ${msgs.join(", ")}`);
    }
  }

  return parts.join(" · ") || "Validation failed";
}
