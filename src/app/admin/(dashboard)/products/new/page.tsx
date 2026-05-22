import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/ProductForm";
import { listCategories } from "@/lib/cms/categories";

export default async function NewProductPage() {
  const categories = await listCategories();

  return (
    <>
      <AdminPageHeader
        title="Add product"
        description="Create a new item for your catalog"
      />
      <ProductForm mode="create" categories={categories} />
    </>
  );
}
