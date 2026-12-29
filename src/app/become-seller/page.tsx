import type { Metadata } from "next";
import Link from "next/link";
import {
  Store,
  TrendingUp,
  Users,
  ShieldCheck,
  Upload,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Become a Seller",
  description:
    "Join PixelMart as a seller and start sharing your digital products with customers.",
};

const benefits = [
  {
    icon: TrendingUp,
    title: "Grow Your Business",
    description:
      "Reach new customers and grow your digital product business.",
    color: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    card: "bg-white dark:bg-[#251D38]",
  },
  {
    icon: Users,
    title: "Reach More Customers",
    description:
      "Showcase your digital products to a community of potential buyers.",
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300",
    card: "bg-[#ECFEFF] dark:bg-[#17313A]",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Marketplace",
    description:
      "Sell through a marketplace designed to support buyers and creators.",
    color: "bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300",
    card: "bg-[#FCE7F3] dark:bg-[#382033]",
  },
  {
    icon: Upload,
    title: "Easy Product Management",
    description:
      "Manage your digital products and track your sales from your dashboard.",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    card: "bg-[#FEF3C7] dark:bg-[#382D1D]",
  },
];

const steps = [
  "Create your PixelMart account.",
  "Submit your seller application.",
  "Wait for admin approval.",
  "Start adding and selling digital products.",
];

export default function BecomeSellerPage() {
  return (
    <main className="overflow-hidden text-gray-900 dark:text-white">
      {/* Hero Banner */}
      <section className="bg-[#EDE9FE] px-4 py-8 dark:bg-[#211A35] sm:px-6 lg:px-8">
        <div
          className="relative mx-auto flex min-h-[480px] max-w-7xl items-center overflow-hidden rounded-3xl bg-cover bg-center px-6 py-16 text-white shadow-xl sm:px-12 lg:min-h-[540px] lg:px-20"
          style={{
            backgroundImage:
              "linear-gradient(110deg, rgba(15,23,42,0.97) 0%, rgba(76,29,149,0.88) 52%, rgba(8,145,178,0.45) 100%), url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1800&auto=format&fit=crop&q=85')",
          }}
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-purple-400/30 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 backdrop-blur-sm">
              <Store size={18} />
              Become a PixelMart Seller
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Turn Your Creativity Into{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
                Opportunity
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-200 sm:text-lg">
              Share your digital creations, connect with customers and start
              building your digital business with PixelMart.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-7 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Create Your Account <ArrowRight size={19} />
              </Link>

              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm font-medium text-gray-200">
              <span>✓ Easy Setup</span>
              <span>✓ Seller Dashboard</span>
              <span>✓ Grow Your Business</span>
            </div>
          </div>
        </div>
      </section>

      {/* Seller Benefits */}
      <section className="bg-[#F3E8FF] px-6 py-20 dark:bg-[#171126]">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-bold tracking-widest text-purple-700 dark:text-purple-400">
              SELL WITH CONFIDENCE
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Why Sell on PixelMart?
            </h2>

            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              Get access to useful tools and opportunities to showcase your
              digital products.
            </p>

            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className={`rounded-2xl border border-purple-100/70 p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 ${benefit.card}`}
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${benefit.color}`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="bg-[#CCFBF1] px-6 py-20 dark:bg-[#102F32]"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <p className="font-bold tracking-widest text-teal-700 dark:text-teal-300">
              GETTING STARTED
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              How to Become a Seller
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-300">
              Follow these simple steps to start your selling journey.
            </p>

            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" />
          </div>

          <div className="space-y-5">
            {steps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-5 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-teal-800 dark:bg-[#193D3D]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 text-lg font-extrabold text-white shadow-md">
                  {index + 1}
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle
                    size={20}
                    className="shrink-0 text-emerald-500"
                  />

                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#FCE7F3] px-6 py-20 dark:bg-[#24172B]">
        <div className="mx-auto max-w-5xl">
          <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#0891B2] px-7 py-16 text-center text-white shadow-2xl sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-pink-400/30 blur-3xl" />

            <div className="relative z-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-white/30 bg-white/15 shadow-lg backdrop-blur-sm">
                <Store size={42} />
              </div>

              <h2 className="mt-7 text-3xl font-extrabold sm:text-4xl">
                Start Your Selling Journey Today
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-white/85">
                Join PixelMart and take the next step toward sharing your
                creativity with the world.
              </p>

              <Link
                href="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-purple-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-cyan-50"
              >
                Get Started <ArrowRight size={19} />
              </Link>

              <p className="mt-6 text-sm text-white/80">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-cyan-200 underline underline-offset-4 hover:text-white"
                >
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}