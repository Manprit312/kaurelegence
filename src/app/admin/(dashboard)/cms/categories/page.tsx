import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CategoryManager } from "@/components/admin/cms/CategoryManager";
import { listCategories } from "@/lib/cms/categories";

export default async function CategoriesCmsPage() {
  const categories = await listCategories(false);

  return (
    <>
      <AdminPageHeader
        title="Categories"
        description="Manage shop categories shown on the storefront"
      />
      <CategoryManager initial={categories} />
    </>
  );
}
