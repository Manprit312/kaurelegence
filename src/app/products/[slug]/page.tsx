import { notFound } from "next/navigation";
import Link from "next/link";
import { Star } from "lucide-react";
import { ProductGallery } from "@/components/product/ProductGallery";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { WhatsAppProductInquiry } from "@/components/product/WhatsAppProductInquiry";
import { fetchProductBySlug } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/types";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  let product = null;

  try {
    product = await fetchProductBySlug(slug);
  } catch {
    product = null;
  }

  if (!product) notFound();

  const onSale =
    product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-xs text-stone-500" aria-label="Breadcrumb">
        <Link href="/products" className="hover:text-rose-500">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-rose-500"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-stone-700">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-rose-400">
            {CATEGORY_LABELS[product.category]}
          </p>
          <h1 className="mt-2 font-serif text-3xl text-stone-800 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-stone-600">
            <Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden />
            <span>
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-2xl font-medium text-stone-800">
              {formatPrice(product.price)}
            </span>
            {onSale ? (
              <span className="text-lg text-stone-400 line-through">
                {formatPrice(product.compareAtPrice!)}
              </span>
            ) : null}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-stone-600">
            {product.description}
          </p>

          {product.fabric ? (
            <p className="mt-4 text-xs uppercase tracking-widest text-stone-500">
              Fabric: <span className="text-stone-700">{product.fabric}</span>
            </p>
          ) : null}

          <div className="mt-8 space-y-4">
            <AddToCartButton product={product} />
            <WhatsAppProductInquiry
              name={product.name}
              slug={product.slug}
              price={product.price}
              variant="detail"
            />
            <p className="text-center text-xs text-[var(--foreground-muted)]">
              Questions on fit, fabric or delivery? Chat with us on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
