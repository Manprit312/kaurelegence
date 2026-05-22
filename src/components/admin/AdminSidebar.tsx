"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Plus,
  ExternalLink,
  LogOut,
  PanelTop,
  PanelBottom,
  Home,
  Tags,
} from "lucide-react";
import { adminSignOutAction } from "@/app/actions/admin-auth";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/cms/header", label: "Header", icon: PanelTop },
  { href: "/admin/cms/footer", label: "Footer", icon: PanelBottom },
  { href: "/admin/cms/homepage", label: "Homepage", icon: Home },
  { href: "/admin/cms/categories", label: "Categories", icon: Tags },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/products/new", label: "Add Product", icon: Plus },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
];

function isNavActive(href: string, pathname: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  if (href === "/admin/products/new") return pathname === "/admin/products/new";
  if (href === "/admin/products") {
    return (
      pathname === "/admin/products" ||
      /^\/admin\/products\/[^/]+\/edit$/.test(pathname)
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminSidebar() {
  const pathname = usePathname();

  const handleLogout = () => {
    void adminSignOutAction();
  };

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-stone-200 bg-white">
      <div className="border-b border-stone-100 px-5 py-6">
        <Link href="/admin" className="font-serif text-lg tracking-widest text-stone-900">
          KAUR<span className="text-[#b76e79]">ADMIN</span>
        </Link>
        <p className="mt-1 text-[10px] uppercase tracking-widest text-stone-500">
          Store management
        </p>
      </div>

      <nav className="flex-1 space-y-1 p-4" aria-label="Admin navigation">
        {links.map(({ href, label, icon: Icon }) => {
          const active = isNavActive(href, pathname);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-[#faf8f5] font-medium text-[#b76e79]"
                  : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-stone-100 p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-stone-600 hover:bg-stone-50"
        >
          <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          View store
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-stone-600 hover:bg-stone-50"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          Sign out
        </button>
      </div>
    </aside>
  );
}
