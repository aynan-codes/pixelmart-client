"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  UserRound,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";
import { toast } from "sonner";

import ThemeToggle from "./ThemeToggle";
import useAuth from "@/hooks/useAuth";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "/explore" },
  { name: "Become a Seller", href: "/become-seller" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function ProfileButton({
  mobile = false,
  onClick,
}: {
  mobile?: boolean;
  onClick?: () => void;
}) {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  if (!user) return null;

  const dashboardHref =
    user.role === "admin"
      ? "/dashboard/admin"
      : user.role === "seller"
        ? "/dashboard/seller"
        : "/dashboard";

  const handleLogout = async () => {
    setDropdownOpen(false);
    onClick?.();

    try {
      await logout();
      toast.success("Logged out successfully!");
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <div className={`relative z-[70] ${mobile ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setDropdownOpen((previous) => !previous);
        }}
        aria-expanded={dropdownOpen}
        aria-label="Open profile menu"
        className={`flex items-center justify-between gap-2 rounded-xl border border-cyan-400/30 bg-gradient-to-r from-purple-500/15 to-cyan-400/15 font-semibold text-white transition-all duration-300 hover:border-cyan-400/60 hover:bg-white/10 ${
          mobile ? "w-full px-4 py-3 text-sm" : "px-3.5 py-2 text-sm"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-cyan-400/60 bg-gradient-to-br from-[#6D28D9] to-[#06B6D4] text-white">
            {user.profileImage ? (
              <Image
                src={user.profileImage}
                alt={user.name}
                fill
                sizes="36px"
                unoptimized
                className="object-cover"
              />
            ) : (
              <UserRound size={20} />
            )}
          </span>

          <span className="max-w-[120px] truncate">{user.name}</span>
        </span>

        <ChevronDown
          size={17}
          className={`shrink-0 transition-transform duration-200 ${
            dropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {dropdownOpen && (
        <div
          className={`absolute z-[80] w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-[#1E293B] ${
            mobile
              ? "bottom-full left-0 mb-2"
              : "right-0 top-full mt-3 w-60"
          }`}
        >
          <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700">
            <p className="truncate text-sm font-bold text-gray-900 dark:text-white">
              {user.name}
            </p>

            <p className="mt-1 truncate text-xs text-gray-500 dark:text-gray-400">
              {user.email}
            </p>

            <span className="mt-2 inline-block rounded-full bg-purple-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:bg-purple-500/10 dark:text-purple-400">
              {user.role} Account
            </span>
          </div>

          <div className="p-2">
            <Link
              href="/profile"
              onClick={() => {
                setDropdownOpen(false);
                onClick?.();
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-700 dark:text-gray-200 dark:hover:bg-purple-500/10 dark:hover:text-purple-400"
            >
              <User size={18} />
              My Profile
            </Link>

            <Link
              href={dashboardHref}
              onClick={() => {
                setDropdownOpen(false);
                onClick?.();
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-purple-50 hover:text-purple-700 dark:text-gray-200 dark:hover:bg-purple-500/10 dark:hover:text-purple-400"
            >
              <LayoutDashboard size={18} />
              My Dashboard
            </Link>

            <div className="my-1 border-t border-gray-100 dark:border-gray-700" />

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const pathname = usePathname();

  const { user, loading } = useAuth();

  const isDashboardPage = pathname.startsWith("/dashboard");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const showAuthActions = mounted && !loading;

  const handleMobileMenu = () => {
    if (isDashboardPage) {
      setMenuOpen(false);

      window.dispatchEvent(
        new CustomEvent("pixelmart:toggle-dashboard-sidebar")
      );

      return;
    }

    setMenuOpen((previous) => !previous);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0F172A]/95 shadow-xl shadow-slate-950/10 backdrop-blur-xl">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#06B6D4]" />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#06B6D4] text-xl font-black text-white shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            P
          </span>

          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-[#A78BFA]">Pixel</span>
            <span className="text-[#22D3EE]">Mart</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group relative rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "border-cyan-400/40 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 text-white shadow-lg shadow-cyan-500/10"
                    : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.name}

                {active ? (
                  <span className="absolute -bottom-[1px] left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#22D3EE]" />
                ) : (
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <div className="rounded-xl border border-white/10 bg-white/5 p-1">
            <ThemeToggle />
          </div>

          {showAuthActions ? (
            user ? (
              <ProfileButton />
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-purple-400/50 hover:bg-purple-500/10"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-purple-500/40"
                >
                  Get Started
                </Link>
              </>
            )
          ) : (
            <div className="h-10 w-24" />
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={handleMobileMenu}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10"
            aria-label={
              isDashboardPage
                ? "Toggle dashboard sidebar"
                : "Toggle navigation menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen && !isDashboardPage ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation - Hidden on Dashboard */}
      {menuOpen && !isDashboardPage && (
        <div className="border-t border-white/10 bg-[#0F172A] px-4 py-5 shadow-2xl lg:hidden sm:px-6">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "border-cyan-400/40 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 text-cyan-300 shadow-lg shadow-cyan-500/10"
                      : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-[#22D3EE]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="relative z-[70] mt-4 flex flex-col items-start gap-3 border-t border-white/10 pt-5">
            <div className="rounded-xl border border-white/10 bg-white/5 p-1">
              <ThemeToggle />
            </div>

            {showAuthActions ? (
              user ? (
                <ProfileButton
                  mobile
                  onClick={() => setMenuOpen(false)}
                />
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-purple-500/20"
                  >
                    Get Started
                  </Link>
                </>
              )
            ) : null}
          </div>
        </div>
      )}
    </header>
  );
}