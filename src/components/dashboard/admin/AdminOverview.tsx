"use client";

import {
  Users,
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
} from "lucide-react";

interface AdminOverviewProps {
  totalUsers?: number;
  totalSellers?: number;
  totalProducts?: number;
  totalOrders?: number;
  totalRevenue?: number;
  totalPayments?: number;
}

const AdminOverview = ({
  totalUsers = 0,
  totalSellers = 0,
  totalProducts = 0,
  totalOrders = 0,
  totalRevenue = 0,
  totalPayments = 0,
}: AdminOverviewProps) => {
  const stats = [
    {
      title: "Total Users",
      value: totalUsers.toLocaleString(),
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Sellers",
      value: totalSellers.toLocaleString(),
      icon: Store,
      color: "purple",
    },
    {
      title: "Total Products",
      value: totalProducts.toLocaleString(),
      icon: Package,
      color: "cyan",
    },
    {
      title: "Total Orders",
      value: totalOrders.toLocaleString(),
      icon: ShoppingBag,
      color: "orange",
    },
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "green",
    },
    {
      title: "Total Payments",
      value: totalPayments.toLocaleString(),
      icon: TrendingUp,
      color: "pink",
    },
  ];

  const colorClasses: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    purple:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    cyan: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
    orange:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    green:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    pink: "bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
  };

  return (
    <section>
      <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Platform Overview
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          A quick overview of your marketplace statistics.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {stat.title}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </h3>
                </div>

                <div
                  className={`rounded-xl p-3 ${colorClasses[stat.color]}`}
                >
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AdminOverview;