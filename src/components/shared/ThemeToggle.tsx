"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/providers/ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Same HTML during server rendering and initial client hydration
  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Change theme"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-yellow-400"
      >
        <Sun size={20} />
      </button>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-purple-400/20 bg-gradient-to-br from-purple-500/10 to-cyan-400/10 shadow-sm transition-all duration-300 hover:scale-110 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-purple-500/20 active:scale-95"
    >
      {/* Background Glow */}
      <span className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-cyan-400/0 opacity-0 transition-all duration-300 group-hover:from-purple-500/15 group-hover:to-cyan-400/15 group-hover:opacity-100" />

      <Sun
        size={21}
        strokeWidth={2.2}
        className={`absolute text-amber-400 transition-all duration-500 ${
          isDark
            ? "rotate-[-90deg] scale-0 opacity-0"
            : "rotate-0 scale-100 opacity-100 group-hover:rotate-45"
        }`}
      />

      <Moon
        size={21}
        strokeWidth={2.2}
        className={`absolute text-purple-400 transition-all duration-500 ${
          isDark
            ? "rotate-0 scale-100 opacity-100 group-hover:-rotate-12"
            : "rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  );
}