import { DynamicHero } from "@/components/home/DynamicHero";
import { DynamicTrending } from "@/components/home/DynamicTrending";
import { NewArrivals } from "@/components/home/NewArrivals";
import { DynamicFestiveBanner } from "@/components/home/DynamicFestiveBanner";
import { DynamicTestimonials } from "@/components/home/DynamicTestimonials";
import { DynamicInstagram } from "@/components/home/DynamicInstagram";
import { fetchProducts } from "@/lib/products";
import { getHomepageContentMap } from "@/lib/cms/homepage";
import { listCategories } from "@/lib/cms/categories";
import { listBanners } from "@/lib/cms/banners";
import { DEFAULT_HERO } from "@/data/cms-defaults";
import type { HeroContent, InstagramItem, Testimonial } from "@/types/cms";
import type { Product } from "@/types";

/** Always read fresh CMS content (not static build cache) */
export const dynamic = "force-dynamic";

export default async function HomePage() {
  let newArrivals: Product[] = [];
  try {
    newArrivals = await fetchProducts({ sort: "newest" });
    if (!newArrivals.length) {
      newArrivals = await fetchProducts({});
    }
  } catch {
    newArrivals = [];
  }

  const [sectionsMap, categories, festiveBanners] = await Promise.all([
    getHomepageContentMap(),
    listCategories(),
    listBanners("festive"),
  ]);

  const hero =
    (sectionsMap.hero?.content as unknown as HeroContent | undefined) ??
    DEFAULT_HERO;
  const trending = sectionsMap.trending?.content as {
    heading?: string;
    subheading?: string;
  };
  const newArrivalsMeta = sectionsMap.new_arrivals?.content as {
    heading?: string;
    subheading?: string;
  };
  const testimonialsSection = sectionsMap.testimonials?.content as {
    heading?: string;
    subheading?: string;
    items?: Testimonial[];
  };
  const instagramSection = sectionsMap.instagram?.content as {
    heading?: string;
    subheading?: string;
    items?: InstagramItem[];
  };

  const festiveBanner = festiveBanners[0];

  return (
    <>
      <DynamicHero content={hero} />
      <DynamicTrending
        heading={trending?.heading ?? "Trending Collections"}
        subheading={trending?.subheading}
        categories={categories}
      />
      <NewArrivals
        products={newArrivals}
        heading={newArrivalsMeta?.heading}
        subheading={newArrivalsMeta?.subheading}
      />
      {festiveBanner ? <DynamicFestiveBanner banner={festiveBanner} /> : null}
      {testimonialsSection?.items?.length ? (
        <DynamicTestimonials
          heading={testimonialsSection.heading ?? "What Our Clients Say"}
          subheading={testimonialsSection.subheading}
          items={testimonialsSection.items}
        />
      ) : null}
      {instagramSection?.items?.length ? (
        <DynamicInstagram
          heading={instagramSection.heading ?? "@kaurelegence"}
          subheading={instagramSection.subheading}
          items={instagramSection.items}
        />
      ) : null}
    </>
  );
}
