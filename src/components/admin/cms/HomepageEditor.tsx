"use client";

import { useState, useTransition } from "react";
import {
  saveHomepageSection,
  saveBannerAction,
} from "@/app/actions/cms";
import type {
  Banner,
  HeroContent,
  HomepageSection,
  InstagramItem,
} from "@/types/cms";
import { DEFAULT_HERO } from "@/data/cms-defaults";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/admin/ImageUploader";

function SectionMessage({
  text,
  variant = "success",
}: {
  text: string;
  variant?: "success" | "error";
}) {
  if (!text) return null;
  return (
    <p
      className={
        variant === "error"
          ? "text-sm text-red-600"
          : "text-sm text-[#b76e79]"
      }
      role="status"
    >
      {text}
    </p>
  );
}

export function HomepageEditor({
  sections,
  festiveBanner,
}: {
  sections: Record<string, HomepageSection>;
  festiveBanner: Banner | null;
}) {
  const hero =
    (sections.hero?.content as unknown as HeroContent | undefined) ?? DEFAULT_HERO;
  const instagramContent = sections.instagram?.content as {
    heading?: string;
    subheading?: string;
    items?: InstagramItem[];
  };

  const [heroData, setHeroData] = useState(hero);
  const [festive, setFestive] = useState<Banner>(
    festiveBanner ?? {
      id: "",
      title: "Festive Collection",
      subtitle: "",
      imageUrl: "",
      imageAlt: "Festive banner",
      ctaLabel: "Shop now",
      ctaHref: "/products?featured=true",
      placement: "festive",
      isActive: true,
      sortOrder: 0,
    }
  );
  const [instagram, setInstagram] = useState({
    heading: instagramContent?.heading ?? "@kaurelegence",
    subheading: instagramContent?.subheading ?? "",
    items: instagramContent?.items ?? [],
  });

  const [heroPending, startHeroTransition] = useTransition();
  const [festivePending, startFestiveTransition] = useTransition();
  const [instagramPending, startInstagramTransition] = useTransition();

  const [heroMessage, setHeroMessage] = useState("");
  const [festiveMessage, setFestiveMessage] = useState("");
  const [instagramMessage, setInstagramMessage] = useState("");

  const handleSaveHero = () => {
    setHeroMessage("");
    startHeroTransition(async () => {
      try {
        await saveHomepageSection(
          "hero",
          heroData as unknown as Record<string, unknown>,
          "Hero"
        );
        setHeroMessage("Hero saved.");
      } catch {
        setHeroMessage("Failed to save hero.");
      }
    });
  };

  const handleSaveFestive = () => {
    setFestiveMessage("");
    if (!festive.imageUrl.trim()) {
      setFestiveMessage("Upload a festive image first.");
      return;
    }
    startFestiveTransition(async () => {
      const result = await saveBannerAction(festive.id || null, {
        title: festive.title,
        subtitle: festive.subtitle,
        imageUrl: festive.imageUrl,
        imageAlt: festive.imageAlt,
        ctaLabel: festive.ctaLabel,
        ctaHref: festive.ctaHref,
        placement: "festive",
        isActive: festive.isActive,
        sortOrder: festive.sortOrder,
      });
      if ("error" in result) {
        setFestiveMessage(result.error);
        return;
      }
      setFestive(result.banner);
      setFestiveMessage("Festive banner saved.");
    });
  };

  const handleSaveInstagram = () => {
    setInstagramMessage("");
    startInstagramTransition(async () => {
      try {
        await saveHomepageSection(
          "instagram",
          {
            heading: instagram.heading,
            subheading: instagram.subheading,
            items: instagram.items,
          },
          "Instagram"
        );
        setInstagramMessage("Instagram gallery saved.");
      } catch {
        setInstagramMessage("Failed to save Instagram section.");
      }
    });
  };

  const updateInstagramItem = (
    index: number,
    patch: Partial<InstagramItem>
  ) => {
    setInstagram((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      ),
    }));
  };

  return (
    <div className="max-w-3xl space-y-10">
      <p className="rounded-xl bg-[#faf8f5] px-4 py-3 text-sm text-stone-600">
        Each section has its own upload and save button. Trending category
        images are edited under{" "}
        <strong>Categories</strong> in the sidebar.
      </p>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-800">
          1. Hero (top of homepage)
        </h2>
        <ImageUploader
          maxImages={1}
          images={
            heroData.imageUrl
              ? [{ url: heroData.imageUrl, alt: heroData.imageAlt }]
              : []
          }
          onChange={(images) => {
            const img = images[0];
            setHeroData((prev) => ({
              ...prev,
              imageUrl: img?.url ?? "",
              imageAlt: img?.alt ?? prev.imageAlt,
            }));
          }}
          productName="Hero"
        />
        <Input
          label="Badge"
          value={heroData.badge}
          onChange={(e) =>
            setHeroData((prev) => ({ ...prev, badge: e.target.value }))
          }
        />
        <Input
          label="Title line 1"
          value={heroData.title}
          onChange={(e) =>
            setHeroData((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <Input
          label="Title accent"
          value={heroData.titleAccent}
          onChange={(e) =>
            setHeroData((prev) => ({ ...prev, titleAccent: e.target.value }))
          }
        />
        <SectionMessage text={heroMessage} />
        <Button
          type="button"
          onClick={handleSaveHero}
          disabled={heroPending}
          loading={heroPending}
        >
          Save hero only
        </Button>
      </section>

      <section className="rounded-2xl border border-rose-100 bg-rose-50/30 p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-800">
          2. Festive banner (wide image mid-page)
        </h2>
        <p className="text-xs text-stone-500">
          This is separate from the hero. Use the upload box below — not the
          hero upload above.
        </p>
        <ImageUploader
          maxImages={1}
          images={
            festive.imageUrl
              ? [{ url: festive.imageUrl, alt: festive.imageAlt ?? "Festive" }]
              : []
          }
          onChange={(images) => {
            const img = images[0];
            setFestive((prev) => ({
              ...prev,
              imageUrl: img?.url ?? "",
              imageAlt: img?.alt ?? prev.imageAlt ?? "Festive banner",
            }));
          }}
          productName="Festive banner"
        />
        <Input
          label="Title"
          value={festive.title}
          onChange={(e) =>
            setFestive((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <Input
          label="Subtitle"
          value={festive.subtitle ?? ""}
          onChange={(e) =>
            setFestive((prev) => ({ ...prev, subtitle: e.target.value }))
          }
        />
        <SectionMessage
          text={festiveMessage}
          variant={festiveMessage.includes("Failed") || festiveMessage.includes("Upload") ? "error" : "success"}
        />
        <Button
          type="button"
          variant="secondary"
          onClick={handleSaveFestive}
          disabled={festivePending}
          loading={festivePending}
        >
          Save festive banner only
        </Button>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-800">
          3. Instagram gallery
        </h2>
        <Input
          label="Heading"
          value={instagram.heading}
          onChange={(e) =>
            setInstagram((prev) => ({ ...prev, heading: e.target.value }))
          }
        />
        {instagram.items.map((item, index) => (
          <div
            key={item.id}
            className="rounded-xl border border-stone-100 bg-stone-50/50 p-4 space-y-3"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
              Image {index + 1}
            </p>
            <ImageUploader
              maxImages={1}
              images={
                item.imageUrl
                  ? [{ url: item.imageUrl, alt: item.alt }]
                  : []
              }
              onChange={(images) => {
                const img = images[0];
                updateInstagramItem(index, {
                  imageUrl: img?.url ?? "",
                  alt: img?.alt ?? item.alt,
                });
              }}
              productName={`Instagram ${index + 1}`}
            />
          </div>
        ))}
        <SectionMessage text={instagramMessage} />
        <Button
          type="button"
          variant="outline"
          onClick={handleSaveInstagram}
          disabled={instagramPending}
          loading={instagramPending}
        >
          Save Instagram only
        </Button>
      </section>
    </div>
  );
}
