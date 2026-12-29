"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function ConditionalFooter() {
  const pathname = usePathname();

  const hideFooter = ["/login", "/register", "/profile"];

  if (hideFooter.includes(pathname)) {
    return null;
  }

  return <Footer />;
}