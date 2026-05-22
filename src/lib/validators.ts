import { z } from "zod";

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

const indianMobileRegex = /^[6-9]\d{9}$/;

function normalizeIndianPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const addressSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters)")
    .max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .refine(
      (value) => indianMobileRegex.test(normalizeIndianPhone(value)),
      "Enter a valid 10-digit Indian mobile number"
    ),
  line1: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(200, "Address is too long"),
  line2: z.string().trim().max(120, "Address line 2 is too long").optional(),
  city: z
    .string()
    .trim()
    .min(2, "Enter your city")
    .max(60, "City name is too long")
    .regex(/^[a-zA-Z\s.'-]+$/, "City can only contain letters"),
  state: z
    .string()
    .trim()
    .min(2, "Enter your state")
    .max(60, "State name is too long")
    .regex(/^[a-zA-Z\s.'-]+$/, "State can only contain letters"),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Pincode must be exactly 6 digits"),
});

export type AddressFormData = z.infer<typeof addressSchema>;

export type AddressFieldErrors = Partial<
  Record<keyof AddressFormData, string>
>;

/** Client-side field errors for checkout / address forms */
export function getAddressFieldErrors(
  address: unknown
): AddressFieldErrors {
  const parsed = addressSchema.safeParse(address);
  if (parsed.success) return {};

  const errors: AddressFieldErrors = {};
  const { fieldErrors } = parsed.error.flatten();

  for (const [field, messages] of Object.entries(fieldErrors)) {
    const msg = Array.isArray(messages) ? messages[0] : undefined;
    if (msg) {
      errors[field as keyof AddressFormData] = msg;
    }
  }

  return errors;
}

export function isAddressValid(address: unknown): boolean {
  return addressSchema.safeParse(address).success;
}

export const visitTrackSchema = z.object({
  visitorId: z.string().trim().min(8).max(64),
  path: z
    .string()
    .trim()
    .min(1)
    .max(500)
    .refine((p) => p.startsWith("/"), "Invalid path"),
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
  category: z.string().trim().min(1, "Select a category"),
  inventoryQuantity: z.coerce.number().int().min(0).optional(),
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
