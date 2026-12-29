"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Users,
  Search,
  UserPlus,
  ArrowLeft,
  Trash2,
  Eye,
  ShieldCheck,
  UserCheck,
  UserX,
} from "lucide-react";

interface UserData {
  id: number;
  name: string;
  email: string;
  role: "Buyer" | "Seller" | "Admin";
  status: "Active" | "Suspended";
  joined: string;
}

const initialUsers: UserData[] = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex@example.com",
    role: "Buyer",
    status: "Active",
    joined: "Dec 18, 2026",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    email: "sarah@example.com",
    role: "Seller",
    status: "Active",
    joined: "Dec 16, 2026",
  },
  {
    id: 3,
    name: "James Cooper",
    email: "james@example.com",
    role: "Buyer",
    status: "Active",
    joined: "Dec 14, 2026",
  },
  {
    id: 4,
    name: "Emma Davis",
    email: "emma@example.com",
    role: "Seller",
    status: "Suspended",
    joined: "Dec 12, 2026",
  },
  {
    id: 5,
    name: "Daniel Smith",
    email: "daniel@example.com",
    role: "Buyer",
    status: "Active",
    joined: "Dec 10, 2026",
  },
  {
    id: 6,
    name: "Olivia Brown",
    email: "olivia@example.com",
    role: "Seller",
    status: "Active",
    joined: "Dec 08, 2026",
  },
  {
    id: 7,
    name: "Michael Johnson",
    email: "michael@example.com",
    role: "Admin",
    status: "Active",
    joined: "Dec 05, 2026",
  },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserData[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const activeUsers = users.filter(
    (user) => user.status === "Active",
  ).length;

  const sellerCount = users.filter(
    (user) => user.role === "Seller",
  ).length;

  const buyerCount = users.filter(
    (user) => user.role === "Buyer",
  ).length;

  const handleToggleStatus = (user: UserData) => {
    const nextStatus =
      user.status === "Active" ? "Suspended" : "Active";

    const confirmed = window.confirm(
      `Are you sure you want to ${
        nextStatus === "Suspended" ? "suspend" : "activate"
      } ${user.name}?`,
    );

    if (!confirmed) {
      toast.info("User status update cancelled.");
      return;
    }

    setUsers((previous) =>
      previous.map((item) =>
        item.id === user.id
          ? { ...item, status: nextStatus }
          : item,
      ),
    );

    toast.success(`${user.name} is now ${nextStatus.toLowerCase()}.`);
  };

  const handleDelete = (user: UserData) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name} from this demo list?`,
    );

    if (!confirmed) {
      toast.info("User deletion cancelled.");
      return;
    }

    setUsers((previous) =>
      previous.filter((item) => item.id !== user.id),
    );

    toast.success("Demo user removed successfully.");
  };

  const handleViewUser = (user: UserData) => {
    toast.info(
      `${user.name} | ${user.email} | ${user.role} | ${user.status}`,
      {
        duration: 5000,
      },
    );
  };

  const handleRoleFilter = (value: string) => {
    setRoleFilter(value);

    toast.info(
      value === "All"
        ? "Showing users from all roles."
        : `Showing ${value.toLowerCase()} accounts.`,
    );
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);

    toast.info(
      value === "All"
        ? "Showing users with all statuses."
        : `Showing ${value.toLowerCase()} users.`,
    );
  };

  const statCards = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      color: "purple",
    },
    {
      title: "Active Users",
      value: activeUsers,
      icon: UserCheck,
      color: "green",
    },
    {
      title: "Total Buyers",
      value: buyerCount,
      icon: UserPlus,
      color: "blue",
    },
    {
      title: "Total Sellers",
      value: sellerCount,
      icon: ShieldCheck,
      color: "cyan",
    },
  ];

  const statColors: Record<string, string> = {
    purple:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    green:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    cyan: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#0F172A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-purple-600 dark:text-purple-400">
              Admin Dashboard / Users
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Manage Users
            </h1>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              View, search, and manage marketplace user accounts.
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
          {statCards.map((stat) => {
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

                  <div className={`rounded-xl p-3 ${statColors[stat.color]}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Users Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="border-b border-gray-200 p-5 dark:border-gray-700 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  All Users
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Manage registered buyers, sellers, and administrators.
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
                    placeholder="Search users..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm text-gray-900 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white sm:w-56"
                  />
                </div>

                <select
                  value={roleFilter}
                  onChange={(event) => handleRoleFilter(event.target.value)}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="All">All Roles</option>
                  <option value="Buyer">Buyer</option>
                  <option value="Seller">Seller</option>
                  <option value="Admin">Admin</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(event) => handleStatusFilter(event.target.value)}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-purple-500 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-gray-50 dark:bg-gray-900/60">
                <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="px-6 py-4 font-semibold">User</th>
                  <th className="px-6 py-4 font-semibold">Role</th>
                  <th className="px-6 py-4 font-semibold">Joined</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                            {user.name.charAt(0)}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">
                              {user.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-500/10 dark:text-purple-400">
                          {user.role}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500 dark:text-gray-400">
                        {user.joined}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.status === "Active"
                              ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                              : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="View user"
                            onClick={() => handleViewUser(user)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-purple-300 hover:text-purple-600 dark:border-gray-600 dark:text-gray-300"
                          >
                            <Eye size={16} />
                          </button>

                          {user.role !== "Admin" && (
                            <button
                              type="button"
                              title={
                                user.status === "Active"
                                  ? "Suspend user"
                                  : "Activate user"
                              }
                              onClick={() => handleToggleStatus(user)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-orange-300 hover:text-orange-600 dark:border-gray-600 dark:text-gray-300"
                            >
                              {user.status === "Active" ? (
                                <UserX size={16} />
                              ) : (
                                <UserCheck size={16} />
                              )}
                            </button>
                          )}

                          {user.role !== "Admin" && (
                            <button
                              type="button"
                              title="Delete demo user"
                              onClick={() => handleDelete(user)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-red-300 hover:text-red-600 dark:border-gray-600 dark:text-gray-300"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                    >
                      No users found. Try changing your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-6 py-4 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Showing {filteredUsers.length} of {users.length} users
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}