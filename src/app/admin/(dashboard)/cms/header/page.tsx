import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { HeaderEditor } from "@/components/admin/cms/HeaderEditor";
import { getSiteSetting } from "@/lib/cms/site-settings";

export default async function HeaderCmsPage() {
  const header = await getSiteSetting("header");

  return (
    <>
      <AdminPageHeader
        title="Header"
        description="Logo, announcement bar, and navigation"
      />
      <HeaderEditor initial={header} />
    </>
  );
}
