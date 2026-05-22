import { PremiumHero } from "@/components/home/PremiumHero";
import { TrendingCollections } from "@/components/home/TrendingCollections";
import { NewArrivals } from "@/components/home/NewArrivals";
import { FestiveBanner } from "@/components/home/FestiveBanner";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { fetchProducts } from "@/lib/products";
import type { Product } from "@/types";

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

  return (
    <>
      <PremiumHero />
      <TrendingCollections />
      <NewArrivals products={newArrivals} />
      <FestiveBanner />
      <Testimonials />
      <InstagramGallery />
    </>
  );
}
