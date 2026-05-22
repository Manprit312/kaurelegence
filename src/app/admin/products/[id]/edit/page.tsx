import { notFound } from "next/navigation";
import { getProductById } from "@/lib/db/products";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/ProductForm";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <>
      <AdminPageHeader
        title="Edit product"
        description={product.name}
      />
      <ProductForm
        mode="edit"
        productId={product._id}
        initial={{
          name: product.name,
          description: product.description,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          category: product.category,
          images: product.images,
          sizes: product.sizes,
          colors: product.colors,
          fabric: product.fabric,
          featured: product.featured,
          inStock: product.inStock,
          tags: product.tags,
        }}
      />
    </>
  );
}
