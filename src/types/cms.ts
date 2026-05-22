export interface NavLink {
  label: string;
  href: string;
}

export const SOCIAL_PLATFORMS = [
  "instagram",
  "pinterest",
  "facebook",
  "youtube",
  "x",
  "linkedin",
  "whatsapp",
  "tiktok",
] as const;

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export const SOCIAL_PLATFORM_LABELS: Record<SocialPlatform, string> = {
  instagram: "Instagram",
  pinterest: "Pinterest",
  facebook: "Facebook",
  youtube: "YouTube",
  x: "X (Twitter)",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
  tiktok: "TikTok",
};

export interface SocialLink {
  platform: SocialPlatform | string;
  href: string;
  label?: string;
}

export interface HeaderSettings {
  /** Brand mark image (upload via admin or default in /public/images) */
  logoImageUrl?: string;
  logoImageAlt?: string;
  logoText: string;
  logoAccent: string;
  announcement: string;
  announcementLink?: string;
  announcementLinkLabel?: string;
  navLinks: NavLink[];
  socialLinks: SocialLink[];
  showSearch: boolean;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FooterContact {
  address?: string;
  email?: string;
  phone?: string;
}

export interface FooterSettings {
  brandName: string;
  brandDescription: string;
  columns: FooterColumn[];
  contact: FooterContact;
  socialLinks: SocialLink[];
  copyright: string;
  paymentMethods: string[];
  showNewsletter: boolean;
  newsletterTitle?: string;
  newsletterSubtitle?: string;
}

export interface SeoSettings {
  siteName: string;
  defaultTitle: string;
  defaultDescription: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroContent {
  badge: string;
  title: string;
  titleAccent: string;
  description: string;
  primaryCta: NavLink;
  secondaryCta?: NavLink;
  stats: HeroStat[];
  imageUrl: string;
  imageAlt: string;
  editorPick?: {
    label: string;
    title: string;
    href: string;
  };
}

export interface TrendingCategory {
  name: string;
  slug: string;
  imageUrl: string;
  href: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  imageUrl?: string;
}

export interface InstagramItem {
  id: string;
  imageUrl: string;
  alt: string;
  href?: string;
}

export interface NewsletterContent {
  title: string;
  subtitle: string;
  placeholder: string;
  buttonLabel: string;
}

export interface HomepageSection {
  id: string;
  sectionKey: string;
  title: string | null;
  content: Record<string, unknown>;
  isActive: boolean;
  sortOrder: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  imageUrl: string;
  imageAlt: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
  placement: "hero" | "festive" | "promo";
  isActive: boolean;
  sortOrder: number;
}

export type SiteSettingKey = "header" | "footer" | "seo";
