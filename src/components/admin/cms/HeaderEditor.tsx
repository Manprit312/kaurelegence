"use client";

import { useState, useTransition } from "react";
import { saveHeaderSettings } from "@/app/actions/cms";
import type { HeaderSettings, NavLink } from "@/types/cms";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { SiteLogo } from "@/components/layout/SiteLogo";
import type { ProductImage } from "@/types";

export function HeaderEditor({ initial }: { initial: HeaderSettings }) {
  const [data, setData] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const logoImages: ProductImage[] = data.logoImageUrl
    ? [{ url: data.logoImageUrl, alt: data.logoImageAlt ?? "Brand logo" }]
    : [];

  const updateNav = (index: number, field: keyof NavLink, value: string) => {
    const navLinks = [...data.navLinks];
    navLinks[index] = { ...navLinks[index], [field]: value };
    setData({ ...data, navLinks });
  };

  const addNav = () => {
    setData({
      ...data,
      navLinks: [...data.navLinks, { label: "New link", href: "/products" }],
    });
  };

  const handleSave = () => {
    startTransition(async () => {
      try {
        await saveHeaderSettings(data);
        setMessage("Header saved.");
      } catch {
        setMessage("Failed to save.");
      }
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
        <h2 className="text-sm font-semibold uppercase tracking-widest">Logo</h2>
        <p className="text-sm text-stone-600">
          Upload your brand mark and edit the name shown beside it (e.g. Kaur&apos;s
          Elegence).
        </p>

        <div className="rounded-xl border border-stone-100 bg-[var(--background)] px-6 py-5">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-stone-500">
            Preview
          </p>
          <SiteLogo header={data} />
        </div>

        <ImageUploader
          images={logoImages}
          maxImages={1}
          productName="Brand logo"
          onChange={(images) => {
            const first = images[0];
            setData({
              ...data,
              logoImageUrl: first?.url ?? "",
              logoImageAlt: first?.alt ?? data.logoImageAlt,
            });
          }}
        />

        <Input
          label="Logo image alt text (accessibility)"
          value={data.logoImageAlt ?? ""}
          onChange={(e) => setData({ ...data, logoImageAlt: e.target.value })}
          placeholder="Kaur's Elegence logo"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Brand name (first line)"
            value={data.logoText}
            onChange={(e) => setData({ ...data, logoText: e.target.value })}
            placeholder="Kaur's"
          />
          <Input
            label="Brand name (second line)"
            value={data.logoAccent}
            onChange={(e) => setData({ ...data, logoAccent: e.target.value })}
            placeholder="Elegence"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest">
          Announcement bar
        </h2>
        <Input
          label="Message"
          value={data.announcement}
          onChange={(e) => setData({ ...data, announcement: e.target.value })}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Link URL"
            value={data.announcementLink ?? ""}
            onChange={(e) =>
              setData({ ...data, announcementLink: e.target.value })
            }
          />
          <Input
            label="Link label"
            value={data.announcementLinkLabel ?? ""}
            onChange={(e) =>
              setData({ ...data, announcementLinkLabel: e.target.value })
            }
          />
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-widest">
            Navigation links
          </h2>
          <Button type="button" variant="outline" onClick={addNav}>
            Add link
          </Button>
        </div>
        {data.navLinks.map((link, i) => (
          <div key={i} className="grid gap-3 sm:grid-cols-2">
            <Input
              label="Label"
              value={link.label}
              onChange={(e) => updateNav(i, "label", e.target.value)}
            />
            <Input
              label="URL"
              value={link.href}
              onChange={(e) => updateNav(i, "href", e.target.value)}
            />
          </div>
        ))}
      </section>

      {message ? (
        <p className="text-sm text-[var(--accent)]" role="status">
          {message}
        </p>
      ) : null}
      <Button onClick={handleSave} disabled={pending}>
        {pending ? "Saving…" : "Save header"}
      </Button>
    </div>
  );
}
