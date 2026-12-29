"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ShoppingBag,
  MessageSquare,
  LogOut,
  X,
  ChevronRight,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import useAuth from "@/hooks/useAuth";

const adminLinks = [
  {
    title: "Overview",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    href: "/dashboard/admin/users",
    icon: Users,
  },
  {
    title: "Seller Applications",
    href: "/dashboard/admin/sellers",
    icon: Store,
  },
  {
    title: "Products",
    href: "/dashboard/admin/products",
    icon: Package,
  },
  {
    title: "Orders & Payments",
    href: "/dashboard/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "Reviews",
    href: "/dashboard/admin/reviews",
    icon: MessageSquare,
  },
];

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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

  const userName = user?.name || "Admin";
  const userEmail = user?.email || "admin@gmail.com";

  const initials = userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const isActive = (href: string) => {
    if (href === "/dashboard/admin") {
      return pathname === href;
    }

    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0F172A]">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-x-0 top-20 bottom-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-20 bottom-0 z-40 flex flex-col border-r border-gray-200 bg-white transition-all duration-300 dark:border-gray-800 dark:bg-gray-900 lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          } ${collapsed ? "w-[88px]" : "w-[270px]"}`}
        >
          {/* Sidebar Logo */}
          <div className="flex h-[76px] items-center justify-between border-b border-gray-100 px-5 dark:border-gray-800">
            {!collapsed && (
              <Link
                href="/dashboard/admin"
                className="text-2xl font-extrabold"
              >
                <span className="text-purple-600">Pixel</span>
                <span className="text-cyan-500">Mart</span>
              </Link>
            )}

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-purple-600 dark:hover:bg-gray-800 lg:block"
              aria-label="Collapse sidebar"
            >
              {collapsed ? (
                <PanelLeftOpen size={20} />
              ) : (
                <PanelLeftClose size={20} />
              )}
            </button>

            <button
              onClick={() => setMobileOpen(false)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>

          {/* Admin Profile */}
          <div
            className={`border-b border-gray-100 py-5 dark:border-gray-800 ${
              collapsed ? "px-3" : "px-5"
            }`}
          >
            <div
              className={`flex items-center ${
                collapsed ? "justify-center" : "gap-3"
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-sm font-bold text-purple-700 dark:bg-purple-500/15 dark:text-purple-300">
                {initials || "A"}
              </div>

              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-gray-900 dark:text-white">
                    {userName}
                  </p>

                  <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                    {userEmail}
                  </p>
                </div>
              )}
            </div>

            {!collapsed && (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 dark:bg-purple-500/10">
                <ShieldCheck
                  size={15}
                  className="text-purple-600 dark:text-purple-400"
                />

                <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
                  Admin Account
                </span>

                <span className="ml-auto h-2 w-2 rounded-full bg-green-500" />
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-3 py-6">
            {!collapsed && (
              <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Admin Dashboard Menu
              </p>
            )}

            <nav className="space-y-1.5">
              {adminLinks.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? item.title : undefined}
                    className={`group relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                      active
                        ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                        : "text-gray-600 hover:bg-purple-50 hover:text-purple-700 dark:text-gray-400 dark:hover:bg-purple-500/10 dark:hover:text-purple-400"
                    } ${collapsed ? "justify-center" : ""}`}
                  >
                    <Icon size={19} className="shrink-0" />

                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.title}</span>

                        {active && <ChevronRight size={16} />}
                      </>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Logout */}
          <div className="border-t border-gray-100 p-3 dark:border-gray-800">
            <button
              onClick={handleLogout}
              title={collapsed ? "Logout" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50 dark:hover:bg-red-500/10 ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <LogOut size={19} />

              {!collapsed && <span>Logout</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}