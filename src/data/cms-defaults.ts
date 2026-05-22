import type {
  Banner,
  Category,
  FooterSettings,
  HeaderSettings,
  HeroContent,
  SeoSettings,
} from "@/types/cms";
import { STOCK_IMAGES } from "@/data/stock-images";
import { TEL_URL, WHATSAPP_URL } from "@/lib/contact";

export const DEFAULT_HEADER: HeaderSettings = {
  logoImageUrl: "/images/kaurs-elegence-logo-transparent.png",
  logoImageAlt: "Kaur's Elegence logo",
  logoText: "Kaur's",
  logoAccent: "Elegence",
  announcement:
    "Complimentary shipping on orders above ₹2,999",
  announcementLink: "/products",
  announcementLinkLabel: "Shop now",
  navLinks: [
    { label: "New In", href: "/products" },
    { label: "Sarees", href: "/products?category=sarees" },
    { label: "Lehengas", href: "/products?category=lehengas" },
    { label: "Suits", href: "/products?category=suits" },
    { label: "Kurtis", href: "/products?category=kurtis" },
    { label: "Festive", href: "/products?featured=true" },
  ],
  socialLinks: [
    { platform: "instagram", href: "https://instagram.com", label: "Instagram" },
    { platform: "pinterest", href: "https://pinterest.com", label: "Pinterest" },
    { platform: "whatsapp", href: WHATSAPP_URL, label: "WhatsApp" },
  ],
  showSearch: true,
};

export const DEFAULT_FOOTER: FooterSettings = {
  brandName: "Kaur's Elegence",
  brandDescription:
    "A luxury destination for Indian ethnic wear — where every piece is chosen for craft, drape & occasion.",
  columns: [
    {
      title: "Shop",
      links: [
        { label: "Sarees", href: "/products?category=sarees" },
        { label: "Suits", href: "/products?category=suits" },
        { label: "Kurtis", href: "/products?category=kurtis" },
        { label: "Lehengas", href: "/products?category=lehengas" },
        { label: "Dupattas", href: "/products?category=dupattas" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Track Order", href: "/orders" },
        { label: "My Account", href: "/account" },
        { label: "Size Guide", href: "/size-guide" },
     
      ],
    },
  ],
  contact: {
    address: "Flagship, Khan Market, New Delhi",
    email: "hello@kaurelegence.com",
    phone: "+91 99962 35832",
  },
  socialLinks: [
    { platform: "instagram", href: "https://instagram.com", label: "Instagram" },
    { platform: "pinterest", href: "https://pinterest.com", label: "Pinterest" },
    { platform: "whatsapp", href: WHATSAPP_URL, label: "WhatsApp" },
  ],
  copyright: "Kaurelegence. All rights reserved.",
  paymentMethods: ["UPI", "Visa", "Razorpay", "Cash on Delivery"],
  showNewsletter: true,
  newsletterTitle: "Join the inner circle",
  newsletterSubtitle: "Early access to drops, styling notes & exclusive offers.",
};

export const DEFAULT_SEO: SeoSettings = {
  siteName: "Kaurelegence",
  defaultTitle: "Kaurelegence | Luxury Indian Ethnic Wear",
  defaultDescription:
    "Discover curated sarees, lehengas, suits & kurtis — quiet luxury for the modern Indian woman.",
};

export const DEFAULT_HERO: HeroContent = {
  badge: "Festive Edit 2026",
  title: "Where tradition",
  titleAccent: "meets couture",
  description:
    "Handpicked sarees, lehengas & occasion wear — styled for the modern Indian woman who loves quiet luxury.",
  primaryCta: { label: "Shop Now", href: "/products" },
  secondaryCta: { label: "Bridal Lehengas", href: "/products?category=lehengas" },
  stats: [
    { value: "500+", label: "Curated styles" },
    { value: "48h", label: "Express dispatch" },
    { value: "4.9★", label: "Client love" },
  ],
  imageUrl: STOCK_IMAGES.hero,
  imageAlt: "Indian model wearing elegant ethnic anarkali and jewellery",
  editorPick: {
    label: "Editor's pick",
    title: "Ivory Banarasi Silk",
    href: "/products",
  },
};

export const DEFAULT_CATEGORIES: Omit<Category, "id">[] = [
  {
    name: "Sarees",
    slug: "sarees",
    description: "Silk, cotton & designer drapes",
    imageUrl: STOCK_IMAGES.saree,
    sortOrder: 1,
    isActive: true,
  },
  {
    name: "Lehengas",
    slug: "lehengas",
    description: "Bridal & festive lehengas",
    imageUrl: STOCK_IMAGES.lehenga,
    sortOrder: 2,
    isActive: true,
  },
  {
    name: "Suits",
    slug: "suits",
    description: "Anarkali & sharara sets",
    imageUrl: STOCK_IMAGES.suit,
    sortOrder: 3,
    isActive: true,
  },
  {
    name: "Kurtis",
    slug: "kurtis",
    description: "Everyday & festive kurtis",
    imageUrl: STOCK_IMAGES.kurti,
    sortOrder: 4,
    isActive: true,
  },
  {
    name: "Dupattas",
    slug: "dupattas",
    description: "Embroidered & printed dupattas",
    imageUrl: STOCK_IMAGES.dupatta,
    sortOrder: 5,
    isActive: true,
  },
];

export const DEFAULT_HOMEPAGE_SECTIONS: {
  sectionKey: string;
  title: string | null;
  content: Record<string, unknown>;
  sortOrder: number;
}[] = [
  {
    sectionKey: "hero",
    title: "Hero",
    content: DEFAULT_HERO as unknown as Record<string, unknown>,
    sortOrder: 0,
  },
  {
    sectionKey: "trending",
    title: "Trending Collections",
    content: {
      heading: "Trending Collections",
      subheading: "Curated edits for every occasion",
    },
    sortOrder: 10,
  },
  {
    sectionKey: "new_arrivals",
    title: "New Arrivals",
    content: {
      heading: "New Arrivals",
      subheading: "Fresh from our ateliers",
      limit: 8,
    },
    sortOrder: 20,
  },
  {
    sectionKey: "testimonials",
    title: "Testimonials",
    content: {
      heading: "Loved by our clients",
      items: [
        {
          id: "1",
          name: "Priya S.",
          location: "Mumbai",
          quote:
            "The Banarasi saree exceeded every expectation — the drape, the zari, the packaging felt like unboxing couture.",
          rating: 5,
        },
        {
          id: "2",
          name: "Ananya R.",
          location: "Delhi",
          quote:
            "Ordered a lehenga for my sister's wedding. Fit was perfect and delivery was faster than promised.",
          rating: 5,
        },
        {
          id: "3",
          name: "Meera K.",
          location: "Bangalore",
          quote:
            "Finally a brand that understands quiet luxury. The kurti set is now my go-to for festive brunches.",
          rating: 5,
        },
      ],
    },
    sortOrder: 40,
  },
  {
    sectionKey: "instagram",
    title: "Instagram",
    content: {
      heading: "@kaurelegence",
      subheading: "Follow our style diary",
      items: [
        {
          id: "1",
          imageUrl: STOCK_IMAGES.saree.replace("w=800", "w=600"),
          alt: "Saree styling",
          href: "https://instagram.com",
        },
        {
          id: "2",
          imageUrl: STOCK_IMAGES.lehenga.replace("w=800", "w=600"),
          alt: "Lehenga look",
          href: "https://instagram.com",
        },
        {
          id: "3",
          imageUrl: STOCK_IMAGES.suit.replace("w=800", "w=600"),
          alt: "Festive suit",
          href: "https://instagram.com",
        },
        {
          id: "4",
          imageUrl: STOCK_IMAGES.portrait1,
          alt: "Bridal edit",
          href: "https://instagram.com",
        },
        {
          id: "5",
          imageUrl: STOCK_IMAGES.kurti.replace("w=800", "w=600"),
          alt: "Kurti collection",
          href: "https://instagram.com",
        },
        {
          id: "6",
          imageUrl: STOCK_IMAGES.dupatta.replace("w=800", "w=600"),
          alt: "Dupatta detail",
          href: "https://instagram.com",
        },
      ],
    },
    sortOrder: 50,
  },
  {
    sectionKey: "newsletter",
    title: "Newsletter",
    content: {
      title: "Join the inner circle",
      subtitle: "Early access to drops, styling notes & exclusive offers.",
      placeholder: "Your email address",
      buttonLabel: "Subscribe",
    },
    sortOrder: 60,
  },
];

export const DEFAULT_BANNERS: Omit<Banner, "id">[] = [
  {
    title: "Festive Couture Week",
    subtitle: "Up to 30% on curated lehengas & sarees",
    imageUrl: STOCK_IMAGES.festive,
    imageAlt: "Festive lehenga collection",
    ctaLabel: "Shop Festive Edit",
    ctaHref: "/products?featured=true",
    placement: "festive",
    isActive: true,
    sortOrder: 0,
  },
];
