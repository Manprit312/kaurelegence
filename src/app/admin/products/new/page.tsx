import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <>
      <AdminPageHeader
        title="Add product"
        description="Create a new item for your catalog"
      />
      <ProductForm mode="create" />
    </>
  );
}
