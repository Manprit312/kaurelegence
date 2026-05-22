import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FooterEditor } from "@/components/admin/cms/FooterEditor";
import { getSiteSetting } from "@/lib/cms/site-settings";

export const dynamic = "force-dynamic";

export default async function FooterCmsPage() {
  const footer = await getSiteSetting("footer");

  return (
    <>
      <AdminPageHeader
        title="Footer"
        description="Brand, links, contact, and copyright"
      />
      <FooterEditor initial={footer} />
    </>
  );
}
