"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import BuyerDashboardLayout from "./buyer/layout";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  // Main dashboard uses the existing Buyer Sidebar.
  if (pathname === "/dashboard") {
    return <BuyerDashboardLayout>{children}</BuyerDashboardLayout>;
  }

  // Admin, Buyer and Seller routes keep their existing layouts.
  return <>{children}</>;
}