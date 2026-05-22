"use client";

import { useState, useTransition } from "react";
import { saveFooterSettings } from "@/app/actions/cms";
import type { FooterSettings, SocialLink, SocialPlatform } from "@/types/cms";
import {
  SOCIAL_PLATFORMS,
  SOCIAL_PLATFORM_LABELS,
} from "@/types/cms";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Plus, Trash2 } from "lucide-react";

export function FooterEditor({ initial }: { initial: FooterSettings }) {
  const [data, setData] = useState(initial);
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const socialLinks = data.socialLinks ?? [];

  const updateSocial = (index: number, patch: Partial<SocialLink>) => {
    setData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((link, i) =>
        i === index ? { ...link, ...patch } : link
      ),
    }));
  };

  const addSocial = (platform: SocialPlatform) => {
    const exists = socialLinks.some(
      (l) => l.platform.toLowerCase() === platform
    );
    if (exists) return;
    setData((prev) => ({
      ...prev,
      socialLinks: [
        ...prev.socialLinks,
        {
          platform,
          href: defaultHref(platform),
          label: SOCIAL_PLATFORM_LABELS[platform],
        },
      ],
    }));
  };

  const removeSocial = (index: number) => {
    setData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index),
    }));
  };

  const handleSave = () => {
    startTransition(async () => {
      try {
        await saveFooterSettings({
          ...data,
          socialLinks: socialLinks.filter((l) => l.href.trim()),
        });
        setMessage("Footer saved.");
      } catch {
        setMessage("Failed to save.");
      }
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <Input
          label="Brand name"
          value={data.brandName}
          onChange={(e) =>
            setData((prev) => ({ ...prev, brandName: e.target.value }))
          }
        />
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-600">
            Brand description
          </label>
          <textarea
            value={data.brandDescription}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                brandDescription: e.target.value,
              }))
            }
            rows={3}
            className="w-full rounded-xl border border-stone-200 px-4 py-3 text-sm"
          />
        </div>
        <Input
          label="Copyright"
          value={data.copyright}
          onChange={(e) =>
            setData((prev) => ({ ...prev, copyright: e.target.value }))
          }
        />
      </section>

      <section className="rounded-2xl border border-rose-100 bg-rose-50/40 p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-800">
            Social media
          </h2>
          <p className="mt-1 text-xs text-stone-500">
            Icons appear in the footer next to your brand. Add a platform, paste
            your profile URL, then save.
          </p>
        </div>

        {socialLinks.length === 0 ? (
          <p className="text-sm text-stone-500">No social links yet.</p>
        ) : (
          <ul className="space-y-4">
            {socialLinks.map((link, index) => (
              <li
                key={`${link.platform}-${index}`}
                className="flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-end"
              >
                <div className="flex items-center gap-3 sm:w-40 shrink-0">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-600">
                    <SocialIcon platform={link.platform} />
                  </span>
                  <span className="text-sm font-medium text-stone-800">
                    {SOCIAL_PLATFORM_LABELS[
                      link.platform as SocialPlatform
                    ] ?? link.platform}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="sm:w-36">
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-600">
                      Platform
                    </label>
                    <select
                      value={link.platform}
                      onChange={(e) =>
                        updateSocial(index, {
                          platform: e.target.value as SocialPlatform,
                          label:
                            SOCIAL_PLATFORM_LABELS[
                              e.target.value as SocialPlatform
                            ],
                        })
                      }
                      className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm outline-none focus:border-[#b76e79]"
                    >
                      {SOCIAL_PLATFORMS.map((p) => (
                        <option key={p} value={p}>
                          {SOCIAL_PLATFORM_LABELS[p]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex-1">
                    <Input
                      label="Profile URL"
                      type="url"
                      value={link.href}
                      onChange={(e) =>
                        updateSocial(index, { href: e.target.value })
                      }
                      placeholder="https://instagram.com/yourbrand"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSocial(index)}
                    className="inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    aria-label={`Remove ${link.platform}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2">
          {SOCIAL_PLATFORMS.filter(
            (p) => !socialLinks.some((l) => l.platform.toLowerCase() === p)
          ).map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() => addSocial(platform)}
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-[#b76e79] hover:text-[#b76e79]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden />
              {SOCIAL_PLATFORM_LABELS[platform]}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest">Contact</h2>
        <Input
          label="Address"
          value={data.contact?.address ?? ""}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              contact: { ...prev.contact, address: e.target.value },
            }))
          }
        />
        <Input
          label="Email"
          value={data.contact?.email ?? ""}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              contact: { ...prev.contact, email: e.target.value },
            }))
          }
        />
        <Input
          label="Phone"
          value={data.contact?.phone ?? ""}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              contact: { ...prev.contact, phone: e.target.value },
            }))
          }
        />
      </section>

      {message ? (
        <p className="text-sm text-[#b76e79]" role="status">
          {message}
        </p>
      ) : null}
      <Button type="button" onClick={handleSave} disabled={pending} loading={pending}>
        Save footer
      </Button>
    </div>
  );
}

function defaultHref(platform: SocialPlatform): string {
  const urls: Record<SocialPlatform, string> = {
    instagram: "https://instagram.com/",
    pinterest: "https://pinterest.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    x: "https://x.com/",
    linkedin: "https://linkedin.com/",
    whatsapp: "https://wa.me/919996235832",
    tiktok: "https://tiktok.com/",
  };
  return urls[platform];
}
