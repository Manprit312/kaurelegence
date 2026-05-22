import type { Category } from "@/types";
import { slugify } from "@/lib/utils";
import { STOCK_IMAGES } from "@/data/stock-images";

interface SeedProduct {
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: Category;
  image: string;
  fabric: string;
  featured?: boolean;
}

const seedList: SeedProduct[] = [
  {
    name: "Ivory Banarasi Silk Saree",
    description:
      "Handwoven Banarasi silk saree with delicate zari border. Perfect for weddings and festive celebrations.",
    price: 18999,
    compareAtPrice: 24999,
    category: "sarees",
    image: STOCK_IMAGES.saree,
    fabric: "Pure Silk",
    featured: true,
  },
  {
    name: "Blush Pink Organza Saree",
    description:
      "Lightweight organza saree in soft blush pink with floral embroidery. Ethereal drape for summer soirées.",
    price: 12499,
    category: "sarees",
    image: STOCK_IMAGES.portrait1,
    fabric: "Organza",
    featured: true,
  },
  {
    name: "Emerald Velvet Anarkali Suit",
    description:
      "Three-piece anarkali suit set with velvet kurta, silk palazzo, and dupatta. Regal festive ensemble.",
    price: 15999,
    compareAtPrice: 19999,
    category: "suits",
    image: STOCK_IMAGES.suit,
    fabric: "Velvet & Silk",
    featured: true,
  },
  {
    name: "Champagne Georgette Sharara Set",
    description:
      "Elegant sharara suit in champagne georgette with mirror work yoke. Contemporary ethnic luxury.",
    price: 13999,
    category: "suits",
    image: STOCK_IMAGES.portrait2,
    fabric: "Georgette",
  },
  {
    name: "Rose Gold Embroidered Kurti",
    description:
      "Straight-cut kurti with rose gold thread embroidery and pearl accents. Office-to-evening versatility.",
    price: 4499,
    category: "kurtis",
    image: STOCK_IMAGES.kurti,
    fabric: "Cotton Silk",
  },
  {
    name: "Ivory Chikankari Kurti",
    description:
      "Lucknowi chikankari kurti in ivory cotton. Breathable elegance for everyday grace.",
    price: 3299,
    compareAtPrice: 4299,
    category: "kurtis",
    image: STOCK_IMAGES.lehenga,
    fabric: "Cotton",
    featured: true,
  },
  {
    name: "Dusty Rose Bridal Lehenga",
    description:
      "Bridal lehenga choli in dusty rose with heavy zardozi and sequin work. Dream wedding couture.",
    price: 89999,
    compareAtPrice: 119999,
    category: "lehengas",
    image: STOCK_IMAGES.lehenga,
    fabric: "Net & Silk",
    featured: true,
  },
  {
    name: "Peach Floral Lehenga Set",
    description:
      "Semi-stitched lehenga with floral print skirt and embroidered blouse. Sangeet-ready charm.",
    price: 34999,
    category: "lehengas",
    image: STOCK_IMAGES.portrait3,
    fabric: "Georgette",
  },
  {
    name: "Gold Tissue Banarasi Dupatta",
    description:
      "Tissue silk dupatta with gold zari weave. Elevates any kurta or lehenga instantly.",
    price: 5999,
    category: "dupattas",
    image: STOCK_IMAGES.saree,
    fabric: "Tissue Silk",
  },
  {
    name: "Soft Pink Phulkari Dupatta",
    description:
      "Hand-embroidered phulkari dupatta in soft pink. Punjabi heritage meets modern styling.",
    price: 3999,
    compareAtPrice: 4999,
    category: "dupattas",
    image: STOCK_IMAGES.dupatta,
    fabric: "Chiffon",
    featured: true,
  },
];

const sizesByCategory: Record<Category, string[]> = {
  sarees: ["Free Size"],
  suits: ["XS", "S", "M", "L", "XL", "XXL"],
  kurtis: ["XS", "S", "M", "L", "XL", "XXL"],
  lehengas: ["XS", "S", "M", "L", "XL"],
  dupattas: ["Free Size"],
};

export function getSeedProducts() {
  return seedList.map((item) => ({
    name: item.name,
    slug: slugify(item.name),
    description: item.description,
    price: item.price,
    compareAtPrice: item.compareAtPrice,
    category: item.category,
    images: [{ url: item.image, alt: item.name }],
    sizes: sizesByCategory[item.category],
    colors: ["Ivory", "Blush Pink", "Rose Gold", "Champagne", "Emerald"],
    fabric: item.fabric,
    featured: item.featured ?? false,
    inStock: true,
    rating: 4.5 + Math.random() * 0.4,
    reviewCount: Math.floor(20 + Math.random() * 180),
    tags: [item.category, item.fabric.toLowerCase(), "ethnic", "indian"],
  }));
}
