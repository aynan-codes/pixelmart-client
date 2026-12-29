"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  CreditCard,
  Heart,
  ShoppingCart,
  Compass,
  UserRound,
  Store,
  ArrowRight,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import orderService from "@/services/order.service";
import wishlistService from "@/services/wishlist.service";

interface DashboardStats {
  totalOrders: number;
  totalSpent: number;
  savedProducts: number;
}

const quickLinks = [
  {
    title: "Explore Products",
    description: "Discover amazing digital products.",
    href: "/explore",
    icon: Compass,
  },
  {
    title: "My Profile",
    description: "Manage your personal information.",
    href: "/profile",
    icon: UserRound,
  },
  {
    title: "Shopping Cart",
    description: "View your selected products.",
    href: "/cart",
    icon: ShoppingCart,
  },
  {
    title: "Become a Seller",
    description: "Start selling your digital products.",
    href: "/become-seller",
    icon: Store,
  },
];

export default function DashboardPage() {
  const { cartCount } = useCart();

  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalSpent: 0,
    savedProducts: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const [ordersResponse, wishlistResponse] = await Promise.all([
          orderService.getMyOrders({ page: 1, limit: 100 }),
          wishlistService.getWishlist(),
        ]);

        // Fetch remaining order pages when necessary
        const remainingPages = await Promise.all(
          Array.from(
            { length: Math.max(0, ordersResponse.pagination.totalPages - 1) },
            (_, index) =>
              orderService.getMyOrders({
                page: index + 2,
                limit: 100,
              })
          )
        );

        const allOrders = [
          ...ordersResponse.orders,
          ...remainingPages.flatMap((page) => page.orders),
        ];

        const totalSpent = allOrders
          .filter((order) => order.paymentStatus === "paid")
          .reduce((total, order) => total + order.total, 0);

        if (!active) return;

        setStats({
          totalOrders: ordersResponse.pagination.total,
          totalSpent,
          savedProducts: wishlistResponse.wishlist.products.length,
        });
      } catch (err) {
        if (!active) return;

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load dashboard data."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const dashboardStats = [
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: Package,
      color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    },
    {
      title: "Total Spent",
      value: `$${stats.totalSpent.toFixed(2)}`,
      icon: CreditCard,
      color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
    },
    {
      title: "Saved Products",
      value: stats.savedProducts,
      icon: Heart,
      color: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
    },
    {
      title: "Cart Items",
      value: cartCount,
      icon: ShoppingCart,
      color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    },
  ];

  return (
    <main className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-2 font-semibold text-primary">
            Welcome to PixelMart
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            My Dashboard 👋
          </h1>

          <p className="mt-3 text-muted-foreground">
            Manage your account, explore products, and track your activities.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold">
                      {loading ? "..." : error ? "—" : stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-4 ${stat.color}`}>
                    <Icon size={26} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-2xl font-bold">Quick Actions</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Access your important pages quickly.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.title}
                  href={link.href}
                  className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
                >
                  <div className="mb-4 text-primary">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-lg font-bold transition-colors group-hover:text-primary">
                    {link.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {link.description}
                  </p>

                  <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                    Open Page <ArrowRight size={16} />
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl bg-gradient-to-r from-purple-700 to-cyan-600 p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Ready to discover something amazing?
          </h2>

          <p className="mt-3 max-w-xl text-white/80">
            Explore premium templates, UI kits, graphics, and other digital
            products on PixelMart.
          </p>

          <Link
            href="/explore"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-purple-700 transition hover:bg-gray-100"
          >
            Explore Products <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}