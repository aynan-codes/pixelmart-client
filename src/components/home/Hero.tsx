"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/shared/Container";

const slides = [
  {
    image: "/hero/slide-1.png",
    alt: "Creative UI Kits",
  },
  {
    image: "/hero/slide-2.png",
    alt: "Premium Templates",
  },
  {
    image: "/hero/slide-3.png",
    alt: "Digital Graphics",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#211044] to-[#082F49] py-16 text-white sm:py-20 lg:py-24">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#6D28D9]/25 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#06B6D4]/20 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

      {/* Light Sweep */}
      <div className="hero-light-sweep pointer-events-none absolute inset-0 z-10" />

      <Container>
        <div className="relative z-20 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Left Content */}
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-purple-400/10 px-4 py-2 text-sm font-semibold text-purple-200 backdrop-blur-sm">
              <span>✨</span>
              Your Creative Digital Marketplace
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Discover & Sell
              <span className="block bg-gradient-to-r from-[#A78BFA] via-[#818CF8] to-[#22D3EE] bg-clip-text text-transparent">
                Digital Products
              </span>
              Without Limits.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore premium templates, graphics, UI kits, fonts, and other
              digital assets. Buy what you love or turn your creativity into
              income with PixelMart.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/explore"
                className="rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] px-7 py-3.5 font-bold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
              >
                Explore Products →
              </Link>

              <Link
                href="/become-seller"
                className="rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10"
              >
                Start Selling
              </Link>
            </div>

            {/* Statistics */}
            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <h3 className="text-2xl font-bold text-white">10K+</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Digital Products
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">5K+</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">1K+</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Creative Sellers
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Image Slider */}
          <div className="relative w-full min-w-0">
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-[#6D28D9]/40 to-[#06B6D4]/40 opacity-80 blur-2xl" />

            <div
              className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl shadow-purple-950/40 backdrop-blur-sm"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Slider Images */}
              <div
                className="flex transition-transform duration-1000 ease-in-out"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                }}
              >
                {slides.map((slide, index) => (
                  <div key={slide.image} className="relative min-w-full">
                    <div className="relative aspect-[4/3] w-full bg-slate-900/50 sm:aspect-[16/10] lg:aspect-[5/4]">
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-contain"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Dots */}
              <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={currentSlide === index}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      currentSlide === index
                        ? "w-8 bg-[#22D3EE]"
                        : "w-2.5 bg-white/70 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}