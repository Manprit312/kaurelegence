import { createSupabaseAdmin } from "@/lib/supabase/server";
import {
  DEFAULT_FOOTER,
  DEFAULT_HEADER,
  DEFAULT_SEO,
} from "@/data/cms-defaults";
import type {
  FooterSettings,
  HeaderSettings,
  SeoSettings,
  SiteSettingKey,
  SocialLink,
} from "@/types/cms";
import { WHATSAPP_URL } from "@/lib/contact";

function ensureWhatsAppLink(links: SocialLink[] | undefined): SocialLink[] {
  const list = links ?? [];
  if (list.some((l) => l.platform.toLowerCase() === "whatsapp")) {
    return list;
  }
  return [
    ...list,
    { platform: "whatsapp", href: WHATSAPP_URL, label: "WhatsApp" },
  ];
}

export async function getSiteSetting(
  key: "header"
): Promise<HeaderSettings>;
export async function getSiteSetting(
  key: "footer"
): Promise<FooterSettings>;
export async function getSiteSetting(key: "seo"): Promise<SeoSettings>;
export async function getSiteSetting(
  key: SiteSettingKey
): Promise<HeaderSettings | FooterSettings | SeoSettings> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .maybeSingle();

  if (error) throw error;

  if (key === "header") {
    const stored = data?.value as HeaderSettings | undefined;
    const merged = { ...DEFAULT_HEADER, ...stored } as HeaderSettings;
    const legacyLogoPaths = [
      "/images/kaurs-elegence-logo.png",
      "/images/kaurs-elegence-logo-transparent.png",
    ];
    if (!merged.logoImageUrl || legacyLogoPaths.includes(merged.logoImageUrl)) {
      merged.logoImageUrl = DEFAULT_HEADER.logoImageUrl;
    }
    merged.socialLinks = ensureWhatsAppLink(merged.socialLinks);
    return merged;
  }
  if (key === "footer") {
    const stored = data?.value as FooterSettings | undefined;
    const merged = { ...DEFAULT_FOOTER, ...stored } as FooterSettings;
    merged.socialLinks = ensureWhatsAppLink(merged.socialLinks);
    return merged;
  }
  const stored = data?.value as SeoSettings | undefined;
  return { ...DEFAULT_SEO, ...stored } as SeoSettings;
}

export async function getAllSiteSettings(): Promise<{
  header: HeaderSettings;
  footer: FooterSettings;
  seo: SeoSettings;
}> {
  const [header, footer, seo] = await Promise.all([
    getSiteSetting("header"),
    getSiteSetting("footer"),
    getSiteSetting("seo"),
  ]);
  return { header, footer, seo };
}

export async function upsertSiteSetting(
  key: SiteSettingKey,
  value: HeaderSettings | FooterSettings | SeoSettings
): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from("site_settings").upsert({
    key,
    value: value as unknown as import("@/lib/supabase/database.types").Json,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}
