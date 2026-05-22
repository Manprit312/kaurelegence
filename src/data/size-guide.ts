import type { ProductCategorySlug } from "@/types";

export interface SizeGuideRow {
  size: string;
  bust?: string;
  waist?: string;
  hip?: string;
  length?: string;
  notes?: string;
}

export interface SizeGuideSection {
  id: string;
  title: string;
  subtitle: string;
  categories: string[];
  rows: SizeGuideRow[];
  fitNote: string;
}

export const MEASURING_TIPS = [
  {
    title: "Bust",
    body: "Measure around the fullest part of your chest, keeping the tape parallel to the floor.",
  },
  {
    title: "Waist",
    body: "Measure around your natural waistline — typically the narrowest point above the navel.",
  },
  {
    title: "Hip",
    body: "Measure around the fullest part of your hips, about 7–9 inches below the waist.",
  },
  {
    title: "Length",
    body: "For kurtis, measure from shoulder to desired hem. For sarees, we list total drape length.",
  },
] as const;

export const SIZE_GUIDE_SECTIONS: SizeGuideSection[] = [
  {
    id: "kurtis-suits",
    title: "Kurtis & Suits",
    subtitle: "Standard ready-to-wear sizing (body measurements in inches)",
    categories: ["kurtis", "suits"],
    rows: [
      { size: "XS", bust: "32", waist: "26", hip: "35", length: "38" },
      { size: "S", bust: "34", waist: "28", hip: "37", length: "40" },
      { size: "M", bust: "36", waist: "30", hip: "39", length: "42" },
      { size: "L", bust: "38", waist: "32", hip: "41", length: "44" },
      { size: "XL", bust: "40", waist: "34", hip: "43", length: "44" },
      { size: "XXL", bust: "42", waist: "36", hip: "45", length: "46" },
      {
        size: "Free Size",
        bust: "36–40",
        waist: "30–34",
        hip: "39–43",
        length: "40–44",
        notes: "Relaxed fit; best for 36–40\" bust",
      },
    ],
    fitNote:
      "If you are between sizes, we recommend sizing up for a comfortable festive fit. Custom stitching available on request via WhatsApp.",
  },
  {
    id: "sarees",
    title: "Sarees",
    subtitle: "Saree drape length & unstitched blouse fabric",
    categories: ["sarees"],
    rows: [
      {
        size: "Standard",
        length: "5.5 m",
        notes: "Includes blouse piece (approx. 0.8–1 m unstitched fabric)",
      },
      {
        size: "Tall / Plus",
        length: "6.3 m",
        notes: "Recommended if height is above 5'6\" or preferred for fuller pleats",
      },
      {
        size: "Blouse — S",
        bust: "34",
        waist: "28",
        notes: "Unstitched; tailor to your measurements",
      },
      { size: "Blouse — M", bust: "36", waist: "30" },
      { size: "Blouse — L", bust: "38", waist: "32" },
      { size: "Blouse — XL", bust: "40", waist: "34" },
    ],
    fitNote:
      "Sarees are one-size for drape. Blouse fabric is unstitched — share your bust & shoulder measurements with us for tailoring guidance.",
  },
  {
    id: "lehengas",
    title: "Lehengas",
    subtitle: "Lehenga skirt & choli (inches)",
    categories: ["lehengas"],
    rows: [
      { size: "S", bust: "34", waist: "28", hip: "37", length: "42" },
      { size: "M", bust: "36", waist: "30", hip: "39", length: "43" },
      { size: "L", bust: "38", waist: "32", hip: "41", length: "44" },
      { size: "XL", bust: "40", waist: "34", hip: "43", length: "44" },
      { size: "XXL", bust: "42", waist: "36", hip: "45", length: "45" },
      {
        size: "Free Size",
        bust: "36–40",
        waist: "30–34",
        hip: "39–43",
        notes: "Elasticated waistband where noted on product",
      },
    ],
    fitNote:
      "Lehenga cholis are often semi-stitched. For can-can or heavy embroidery styles, consider one size up for ease of movement.",
  },
  {
    id: "dupattas",
    title: "Dupattas",
    subtitle: "Standard dimensions",
    categories: ["dupattas"],
    rows: [
      { size: "Regular", length: "2.25 m", notes: "Width approx. 36–42\"" },
      { size: "Oversized", length: "2.5 m", notes: "Width approx. 44–48\"" },
      {
        size: "One Size",
        length: "2.25–2.5 m",
        notes: "Most dupattas are one size unless stated on the product page",
      },
    ],
    fitNote:
      "Dupattas do not require body sizing. Check product description for exact length and fabric weight.",
  },
];

export function getSizeGuideSectionForCategory(
  category: string
): SizeGuideSection | undefined {
  return SIZE_GUIDE_SECTIONS.find((s) => s.categories.includes(category));
}

export function isProductCategory(
  category: string
): category is ProductCategorySlug {
  return ["sarees", "suits", "kurtis", "lehengas", "dupattas"].includes(category);
}
