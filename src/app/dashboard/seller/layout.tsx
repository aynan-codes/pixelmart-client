"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingBag,
  Wallet,
  Star,
  User,
  X,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import useAuth from "@/hooks/useAuth";

const menuItems = [
  {
    label: "Overview",
    href: "/dashboard/seller",
    icon: LayoutDashboard,
  },
  {
    label: "My Products",
    href: "/dashboard/seller/products",
    icon: Package,
  },
  {
    label: "Add Product",
    href: "/dashboard/seller/products/add",
    icon: PlusCircle,
  },
  {
    label: "Orders",
    href: "/dashboard/seller/sales",
    icon: ShoppingBag,
  },
  {
    label: "Earnings",
    href: "/dashboard/seller/earnings",
    icon: Wallet,
  },
  {
    label: "Reviews",
    href: "/dashboard/seller/reviews",
    icon: Star,
  },
  {
    label: "Profile",
    href: "/dashboard/seller/profile",
    icon: User,
  },
];

export default function SellerDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, loading } = useAuth();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Authentication and role protection
  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/");
      return;
    }

    if (user.role !== "seller") {
      router.replace("/unauthorized");
    }
  }, [loading, user, router]);

  // Listen for the Global Navbar menu button
  useEffect(() => {
    const toggleSidebar = () => {
      setMobileOpen((previous) => !previous);
    };

    window.addEventListener(
      "pixelmart:toggle-dashboard-sidebar",
      toggleSidebar
    );

    return () => {
      window.removeEventListener(
        "pixelmart:toggle-dashboard-sidebar",
        toggleSidebar
      );
    };
  }, []);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    logout();
  };

  const sidebarWidth = collapsed ? "md:w-[88px]" : "md:w-[270px]";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-600 border-t-transparent" />
      </div>
    );
  }

  if (!user || user.role !== "seller") {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-x-0 top-20 bottom-0 z-30 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-20 bottom-0 z-40 flex w-[270px] flex-col border-r border-slate-200 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-slate-900 ${sidebarWidth} ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
          {!collapsed && (
            <Link
              href="/dashboard/seller"
              className="flex items-center gap-2 text-xl font-bold"
            >
              <Store className="h-7 w-7 text-purple-600" />
              <span>
                <span className="text-purple-600">Pixel</span>
                <span className="text-cyan-500">Mart</span>
              </span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 md:block"
            aria-label="Collapse sidebar"
          >
            {collapsed ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )}
          </button>
        </div>

        {/* Seller Profile */}
        <div className="border-b border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User size={22} />
              )}
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-800 dark:text-white">
                  {user.name}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Seller Account
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {!collapsed && (
            <p className="mb-3 px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Seller Dashboard
            </p>
          )}

          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard/seller" &&
                pathname.startsWith(item.href + "/"));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <Icon size={20} className="shrink-0" />

                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? "Logout" : undefined}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <LogOut size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`min-w-0 flex-1 transition-all duration-300 md:ml-[270px] ${
          collapsed ? "md:ml-[88px]" : ""
        }`}
      >
        <main className="min-h-screen p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}