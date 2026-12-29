import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

import ThemeProvider from "@/providers/ThemeProvider";
import AuthProvider from "@/providers/AuthProvider";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/shared/Navbar";
import ConditionalFooter from "@/components/shared/ConditionalFooter";
import AIChatBox from "@/components/ai/AIChatBox";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PixelMart | Digital Product Marketplace",
    template: "%s | PixelMart",
  },
  description:
    "Discover, buy, and sell premium digital products on PixelMart — your trusted digital marketplace.",
  keywords: [
    "PixelMart",
    "Digital Marketplace",
    "Digital Products",
    "Templates",
    "Graphics",
    "UI Kits",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <Toaster
                position="bottom-right"
                richColors
                closeButton
                duration={3000}
                theme="system"
              />

              <Suspense fallback={null}>
                <Navbar />
              </Suspense>

              <div className="pt-20">{children}</div>

              <Suspense fallback={null}>
                <ConditionalFooter />
              </Suspense>

              <AIChatBox />
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}