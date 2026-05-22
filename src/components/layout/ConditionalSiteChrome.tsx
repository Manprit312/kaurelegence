"use client";

import { usePathname } from "next/navigation";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { BrandPageLoader } from "@/components/layout/BrandPageLoader";
import { RouteProgressLoader } from "@/components/layout/RouteProgressLoader";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";

export function ConditionalSiteChrome({
  children,
  header,
  footer,
}: {
  children: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <BrandPageLoader />
      <RouteProgressLoader />
      <PageViewTracker />
      {header}
      <main className="flex-1 min-w-0 overflow-x-hidden pt-[var(--site-header-h,4.75rem)]">
        {children}
      </main>
      {footer}
      <WhatsAppFab />
    </>
  );
}
