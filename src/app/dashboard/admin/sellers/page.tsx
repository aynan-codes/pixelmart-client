"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Store,
  Search,
  ArrowLeft,
  Eye,
  CheckCircle,
  XCircle,
  Trash2,
  Users,
  Clock,
  ShieldCheck,
} from "lucide-react";

interface Seller {
  id: number;
  name: string;
  store: string;
  email: string;
  products: number;
  sales: number;
  status: "Approved" | "Pending" | "Rejected";
  joined: string;
}

const initialSellers: Seller[] = [
  {
    id: 1,
    name: "Sarah Wilson",
    store: "Creative Studio",
    email: "sarah@example.com",
    products: 12,
    sales: 84,
    status: "Approved",
    joined: "Dec 18, 2026",
  },
  {
    id: 2,
    name: "Emma Davis",
    store: "Design Hub",
    email: "emma@example.com",
    products: 8,
    sales: 42,
    status: "Pending",
    joined: "Dec 17, 2026",
  },
  {
    id: 3,
    name: "Olivia Brown",
    store: "Pixel Graphics",
    email: "olivia@example.com",
    products: 15,
    sales: 126,
    status: "Approved",
    joined: "Dec 15, 2026",
  },
  {
    id: 4,
    name: "Daniel White",
    store: "Digital World",
    email: "daniel@example.com",
    products: 5,
    sales: 18,
    status: "Pending",
    joined: "Dec 14, 2026",
  },
  {
    id: 5,
    name: "Michael Green",
    store: "Modern Templates",
    email: "michael@example.com",
    products: 0,
    sales: 0,
    status: "Rejected",
    joined: "Dec 10, 2026",
  },
  {
    id: 6,
    name: "James Cooper",
    store: "UI Masters",
    email: "james@example.com",
    products: 21,
    sales: 193,
    status: "Approved",
    joined: "Dec 08, 2026",
  },
];

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState<Seller[]>(initialSellers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredSellers = useMemo(() => {
    return sellers.filter((seller) => {
      const matchesSearch =
        seller.name.toLowerCase().includes(search.toLowerCase()) ||
        seller.store.toLowerCase().includes(search.toLowerCase()) ||
        seller.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || seller.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [sellers, search, statusFilter]);

  const approvedCount = sellers.filter(
    (seller) => seller.status === "Approved",
  ).length;

  const pendingCount = sellers.filter(
    (seller) => seller.status === "Pending",
  ).length;

  const rejectedCount = sellers.filter(
    (seller) => seller.status === "Rejected",
  ).length;

  const updateSellerStatus = (
    seller: Seller,
    status: Seller["status"],
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to mark ${seller.store} as ${status}?`,
    );

    if (!confirmed) {
      toast.info("Seller status update cancelled.");
      return;
    }

    setSellers((previous) =>
      previous.map((item) =>
        item.id === seller.id ? { ...item, status } : item,
      ),
    );

    toast.success(`${seller.store} status updated to ${status}.`);
  };

  const deleteSeller = (seller: Seller) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove ${seller.store} from this demo list?`,
    );

    if (!confirmed) {
      toast.info("Seller removal cancelled.");
      return;
    }

    setSellers((previous) =>
      previous.filter((item) => item.id !== seller.id),
    );

    toast.success("Demo seller removed successfully.");
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);
    toast.info(
      value === "All"
        ? "Showing all sellers."
        : `Showing ${value.toLowerCase()} sellers.`,
    );
  };

  const stats = [
    {
      title: "Total Sellers",
      value: sellers.length,
      icon: Store,
      color: "purple",
    },
    {
      title: "Approved Sellers",
      value: approvedCount,
      icon: ShieldCheck,
      color: "green",
    },
    {
      title: "Pending Requests",
      value: pendingCount,
      icon: Clock,
      color: "orange",
    },
    {
      title: "Rejected Sellers",
      value: rejectedCount,
      icon: XCircle,
      color: "red",
    },
  ];

  const colors: Record<string, string> = {
    purple:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    green:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    orange:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    red: "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Admin Dashboard / Sellers
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Manage Sellers
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Review seller applications and manage marketplace stores.
            </p>
          </div>

          <Link
            href="/dashboard/admin"
            onClick={() => toast.info("Returning to Admin Dashboard.")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:text-purple-400"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${colors[stat.color]}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sellers Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 p-5 dark:border-gray-700 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  All Sellers
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Review applications and manage seller accounts.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Search sellers..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-60"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(event) => handleStatusFilter(event.target.value)}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="All">All Status</option>
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">Seller / Store</th>
                  <th className="px-6 py-4 font-semibold">Products</th>
                  <th className="px-6 py-4 font-semibold">Sales</th>
                  <th className="px-6 py-4 font-semibold">Joined</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredSellers.length > 0 ? (
                  filteredSellers.map((seller) => (
                    <tr
                      key={seller.id}
                      className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                            {seller.name.charAt(0)}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">
                              {seller.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              {seller.store}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                              {seller.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm font-medium text-gray-700 dark:text-gray-300">
                        {seller.products}
                      </td>

                      <td className="px-6 py-5 text-sm font-medium text-gray-700 dark:text-gray-300">
                        {seller.sales}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                        {seller.joined}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            seller.status === "Approved"
                              ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                              : seller.status === "Pending"
                                ? "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400"
                                : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                          }`}
                        >
                          {seller.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View seller"
                            onClick={() =>
                              toast.info(
                                `${seller.name} — ${seller.store} (${seller.email})`,
                              )
                            }
                            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 dark:hover:bg-blue-500/10"
                          >
                            <Eye size={17} />
                          </button>

                          {seller.status !== "Approved" && (
                            <button
                              type="button"
                              title="Approve seller"
                              onClick={() =>
                                updateSellerStatus(seller, "Approved")
                              }
                              className="rounded-lg p-2 text-green-600 transition hover:bg-green-50 dark:hover:bg-green-500/10"
                            >
                              <CheckCircle size={17} />
                            </button>
                          )}

                          {seller.status !== "Rejected" && (
                            <button
                              type="button"
                              title="Reject seller"
                              onClick={() =>
                                updateSellerStatus(seller, "Rejected")
                              }
                              className="rounded-lg p-2 text-orange-600 transition hover:bg-orange-50 dark:hover:bg-orange-500/10"
                            >
                              <XCircle size={17} />
                            </button>
                          )}

                          <button
                            type="button"
                            title="Remove seller"
                            onClick={() => deleteSeller(seller)}
                            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      <Users
                        size={32}
                        className="mx-auto mb-3 text-gray-400"
                      />
                      No sellers found. Try changing your search or filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                {filteredSellers.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                {sellers.length}
              </span>{" "}
              sellers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}