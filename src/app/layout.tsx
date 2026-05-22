import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ConditionalSiteChrome } from "@/components/layout/ConditionalSiteChrome";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getSiteSetting } from "@/lib/cms/site-settings";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await getSiteSetting("seo");
    return {
      title: {
        default: seo.defaultTitle,
        template: `%s | ${seo.siteName}`,
      },
      description: seo.defaultDescription,
    };
  } catch {
    return {
      title: {
        default: "Kaurelegence | Luxury Indian Ethnic Wear",
        template: "%s | Kaurelegence",
      },
      description:
        "Shop curated sarees, lehengas, kurtis, suits and dupattas.",
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${outfit.variable} flex min-h-screen min-w-0 flex-col antialiased`}
      >
        <ConditionalSiteChrome
          header={<SiteHeader />}
          footer={<SiteFooter />}
        >
          {children}
        </ConditionalSiteChrome>
      </body>
    </html>
  );
}
