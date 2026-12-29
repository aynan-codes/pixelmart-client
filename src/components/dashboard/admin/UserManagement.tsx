"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Search,
  Users,
  ShieldCheck,
  ShieldBan,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  UserRound,
  Mail,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";
import userService, {
  type User,
  type UserRole,
} from "@/services/user.service";

const LIMIT = 10;

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRole | "all">("all");
  const [status, setStatus] = useState<"all" | "active" | "blocked">("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState<string | null>(null);

  const loadUsers = useCallback(async (showSuccessToast = false) => {
    try {
      setLoading(true);
      setError("");

      const result = await userService.getAllUsers({
        search: search.trim() || undefined,
        role: role === "all" ? undefined : role,
        isBlocked: status === "all" ? undefined : status === "blocked",
        page,
        limit: LIMIT,
      });

      setUsers(result.users);
      setTotalUsers(result.pagination.total);
      setTotalPages(Math.max(1, result.pagination.totalPages));

      if (showSuccessToast) {
        toast.success("Users refreshed successfully.");
      }

      return true;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load users.";

      setError(message);
      toast.error(message);

      return false;
    } finally {
      setLoading(false);
    }
  }, [search, role, status, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadUsers();
    }, 300);

    return () => clearTimeout(timer);
  }, [loadUsers]);

  const handleRoleChange = async (
    userId: string,
    newRole: UserRole,
  ) => {
    const previousUsers = users;
    const previousRole = users.find((user) => user._id === userId)?.role;

    if (previousRole === newRole) return;

    setProcessingId(userId);

    setUsers((current) =>
      current.map((user) =>
        user._id === userId ? { ...user, role: newRole } : user,
      ),
    );

    try {
      await userService.updateUserByAdmin(userId, {
        role: newRole,
      });

      toast.success("User role updated successfully.");
      await loadUsers();
    } catch (err) {
      setUsers(previousUsers);
      toast.error(
        err instanceof Error ? err.message : "Failed to update user role.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleBlockToggle = async (user: User) => {
    const nextBlockedStatus = !user.isBlocked;
    const previousUsers = users;

    setProcessingId(user._id);

    setUsers((current) =>
      current.map((item) =>
        item._id === user._id
          ? { ...item, isBlocked: nextBlockedStatus }
          : item,
      ),
    );

    try {
      await userService.updateUserByAdmin(user._id, {
        isBlocked: nextBlockedStatus,
      });

      toast.success(
        nextBlockedStatus
          ? "User blocked successfully."
          : "User unblocked successfully.",
      );

      await loadUsers();
    } catch (err) {
      setUsers(previousUsers);
      toast.error(
        err instanceof Error ? err.message : "Failed to update user status.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleRefresh = () => {
    void loadUsers(true);
  };

  const handleRoleFilter = (value: UserRole | "all") => {
    setRole(value);
    setPage(1);

    toast.info(
      value === "all"
        ? "Showing users with all roles."
        : `Showing ${value} users.`,
    );
  };

  const handleStatusFilter = (value: typeof status) => {
    setStatus(value);
    setPage(1);

    toast.info(
      value === "all"
        ? "Showing users with all statuses."
        : `Showing ${value} users.`,
    );
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;

    setPage(newPage);
    toast.info(`Loading page ${newPage}.`);
  };

  const activeCount = users.filter((user) => !user.isBlocked).length;
  const blockedCount = users.filter((user) => user.isBlocked).length;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            User Management
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage registered users, roles, and account access.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Total Users
            </p>
            <Users className="text-violet-600" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {totalUsers}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Active Users
            </p>
            <ShieldCheck className="text-emerald-600" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {activeCount}
          </p>
          <p className="mt-1 text-xs text-slate-400">On this page</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Blocked Users
            </p>
            <ShieldBan className="text-rose-600" size={21} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
            {blockedCount}
          </p>
          <p className="mt-1 text-xs text-slate-400">On this page</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search by name or email..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <select
            value={role}
            onChange={(event) =>
              handleRoleFilter(event.target.value as UserRole | "all")
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="seller">Seller</option>
            <option value="buyer">Buyer</option>
          </select>

          <select
            value={status}
            onChange={(event) =>
              handleStatusFilter(event.target.value as typeof status)
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {loading ? (
          <div className="flex min-h-64 items-center justify-center">
            <RefreshCw className="animate-spin text-violet-600" size={28} />
          </div>
        ) : error ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 px-4 text-center">
            <p className="text-sm text-rose-500">{error}</p>
            <button
              type="button"
              onClick={handleRefresh}
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
            >
              Try Again
            </button>
          </div>
        ) : users.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center">
            <UserRound size={36} className="text-slate-300" />
            <p className="mt-3 font-semibold text-slate-700 dark:text-slate-200">
              No users found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                  <tr>
                    <th className="px-5 py-4 font-semibold">User</th>
                    <th className="px-5 py-4 font-semibold">Role</th>
                    <th className="px-5 py-4 font-semibold">Joined</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {users.map((user) => (
                    <tr
                      key={user._id}
                      className="transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {user.profileImage ? (
                            <img
                              src={user.profileImage}
                              alt={user.name}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                              <UserRound size={19} />
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-white">
                              {user.name}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                              <Mail size={12} />
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={user.role}
                          disabled={processingId === user._id}
                          onChange={(event) =>
                            void handleRoleChange(
                              user._id,
                              event.target.value as UserRole,
                            )
                          }
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold capitalize text-slate-700 outline-none focus:border-violet-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <option value="buyer">Buyer</option>
                          <option value="seller">Seller</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-2">
                          <CalendarDays size={14} />
                          {formatDate(user.createdAt)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.isBlocked
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
                              : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                          }`}
                        >
                          {user.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          disabled={processingId === user._id}
                          onClick={() => void handleBlockToggle(user)}
                          className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            user.isBlocked
                              ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300"
                              : "bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-900/20 dark:text-rose-300"
                          }`}
                        >
                          {processingId === user._id
                            ? "Updating..."
                            : user.isBlocked
                              ? "Unblock"
                              : "Block"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 dark:border-slate-800 sm:flex-row">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing {users.length} of {totalUsers} users
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => handlePageChange(page - 1)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ChevronLeft size={18} />
                </button>

                <span className="px-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  Page {page} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => handlePageChange(page + 1)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}