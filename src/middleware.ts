import { type NextRequest } from "next/server";
import {
  redirectWithCookies,
  updateSupabaseSession,
} from "@/lib/supabase/middleware";
import { resolveAdminAccess } from "@/lib/admin/resolve-admin";

export async function middleware(request: NextRequest) {
  const { response, user } = await updateSupabaseSession(request);

  const pathname = request.nextUrl.pathname;
  const isAdminLogin = pathname === "/admin/login";

  if (pathname.startsWith("/admin") && !isAdminLogin) {
    if (!user) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return redirectWithCookies(request, loginUrl, response);
    }

    const { isAdmin } = await resolveAdminAccess(user);

    if (!isAdmin) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("error", "unauthorized");
      return redirectWithCookies(request, loginUrl, response);
    }
  }

  if (isAdminLogin && user) {
    const { isAdmin } = await resolveAdminAccess(user);

    if (isAdmin) {
      const adminUrl = new URL("/admin", request.url);
      return redirectWithCookies(request, adminUrl, response);
    }
  }

  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
