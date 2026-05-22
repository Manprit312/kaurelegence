/** India mobile — editable default for WhatsApp & tel links */
export const WHATSAPP_PHONE = "919996235832";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}`;

export const WHATSAPP_URL_WITH_MESSAGE = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Hi! I'd like to know more about Kaur's Elegence."
)}`;

export const WHATSAPP_DISPLAY = "99962 35832";

export const TEL_URL = `tel:+${WHATSAPP_PHONE}`;

export interface ProductInquiry {
  name: string;
  slug: string;
  price?: number;
  size?: string;
  color?: string;
}

export function formatInquiryPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

/** WhatsApp deep link with product details for inquiry */
export function buildProductInquiryUrl(
  product: ProductInquiry,
  siteOrigin = ""
): string {
  const path = `/products/${product.slug}`;
  const link = siteOrigin ? `${siteOrigin.replace(/\/$/, "")}${path}` : path;
  const priceLine =
    product.price != null ? ` — ${formatInquiryPrice(product.price)}` : "";
  const variant =
    product.size || product.color
      ? `\nSize: ${product.size ?? "—"}, Color: ${product.color ?? "—"}`
      : "";

  const text = `Hi! I'd like to inquire about:

*${product.name}*${priceLine}
${link}${variant}`;

  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
