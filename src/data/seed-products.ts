import type { Category } from "@/types";
import { slugify } from "@/lib/utils";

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
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    fabric: "Pure Silk",
    featured: true,
  },
  {
    name: "Blush Pink Organza Saree",
    description:
      "Lightweight organza saree in soft blush pink with floral embroidery. Ethereal drape for summer soirées.",
    price: 12499,
    category: "sarees",
    image:
      "https://images.unsplash.com/photo-1583292650898-7d22cd27cc6b?w=800&q=80",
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
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d58199?w=800&q=80",
    fabric: "Velvet & Silk",
    featured: true,
  },
  {
    name: "Champagne Georgette Sharara Set",
    description:
      "Elegant sharara suit in champagne georgette with mirror work yoke. Contemporary ethnic luxury.",
    price: 13999,
    category: "suits",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e3367?w=800&q=80",
    fabric: "Georgette",
  },
  {
    name: "Rose Gold Embroidered Kurti",
    description:
      "Straight-cut kurti with rose gold thread embroidery and pearl accents. Office-to-evening versatility.",
    price: 4499,
    category: "kurtis",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e3367?w=800&q=80",
    fabric: "Cotton Silk",
  },
  {
    name: "Ivory Chikankari Kurti",
    description:
      "Lucknowi chikankari kurti in ivory cotton. Breathable elegance for everyday grace.",
    price: 3299,
    compareAtPrice: 4299,
    category: "kurtis",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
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
    image:
      "https://images.unsplash.com/photo-1606800052052-a08af8348e18?w=800&q=80",
    fabric: "Net & Silk",
    featured: true,
  },
  {
    name: "Peach Floral Lehenga Set",
    description:
      "Semi-stitched lehenga with floral print skirt and embroidered blouse. Sangeet-ready charm.",
    price: 34999,
    category: "lehengas",
    image:
      "https://images.unsplash.com/photo-1583292650898-7d22cd27cc6b?w=800&q=80",
    fabric: "Georgette",
  },
  {
    name: "Gold Tissue Banarasi Dupatta",
    description:
      "Tissue silk dupatta with gold zari weave. Elevates any kurta or lehenga instantly.",
    price: 5999,
    category: "dupattas",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    fabric: "Tissue Silk",
  },
  {
    name: "Soft Pink Phulkari Dupatta",
    description:
      "Hand-embroidered phulkari dupatta in soft pink. Punjabi heritage meets modern styling.",
    price: 3999,
    compareAtPrice: 4999,
    category: "dupattas",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d58199?w=800&q=80",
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
