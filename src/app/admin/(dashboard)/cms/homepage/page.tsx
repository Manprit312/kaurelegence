import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { HomepageEditor } from "@/components/admin/cms/HomepageEditor";
import { getHomepageContentMap } from "@/lib/cms/homepage";
import { listBanners } from "@/lib/cms/banners";

export const dynamic = "force-dynamic";

export default async function HomepageCmsPage() {
  const [sections, festiveBanners] = await Promise.all([
    getHomepageContentMap(),
    listBanners("festive", false),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Homepage"
        description="Hero, festive banner, and Instagram images"
      />
      <HomepageEditor
        sections={sections}
        festiveBanner={festiveBanners[0] ?? null}
      />
    </>
  );
}
