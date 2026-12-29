import type { Metadata } from "next";
import Link from "next/link";
import {
  Store,
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Users,
  Sparkles,
  Heart,
  ArrowRight,
  Rocket,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about PixelMart, our mission, vision and commitment to connecting digital creators with customers.",
};

const values = [
  {
    icon: Lightbulb,
    title: "Creativity",
    description:
      "We encourage creators to share their ideas and turn creativity into valuable digital products.",
    color:
      "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    card: "bg-[#E9D5FF] dark:bg-[#35204F]",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Security",
    description:
      "We aim to provide a reliable marketplace where buyers and sellers can connect with confidence.",
    color:
      "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300",
    card: "bg-[#A7F3D0] dark:bg-[#174536]",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We believe in building a supportive community of creators, designers and digital product lovers.",
    color:
      "bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300",
    card: "bg-[#FBCFE8] dark:bg-[#49243B]",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description:
      "We continuously look for better ways to improve the digital shopping and selling experience.",
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300",
    card: "bg-[#FDE68A] dark:bg-[#493A1B]",
  },
];

const features = [
  {
    icon: Store,
    title: "Quality Digital Products",
    description:
      "Discover templates, graphics, UI kits and other useful digital resources in one place.",
    color:
      "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    card: "bg-[#F5D0FE] dark:bg-[#46204C]",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Experience",
    description:
      "We focus on creating a transparent and dependable marketplace experience.",
    color:
      "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300",
    card: "bg-[#BAE6FD] dark:bg-[#193C50]",
  },
  {
    icon: Users,
    title: "Creator Community",
    description:
      "We help digital creators showcase their work and connect with potential customers.",
    color:
      "bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300",
    card: "bg-[#FED7AA] dark:bg-[#49301D]",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden text-gray-900 dark:text-white">
      {/* Hero Banner */}
      <section className="bg-[#EDE9FE] px-4 py-8 dark:bg-[#211A35] sm:px-6 lg:px-8">
        <div
          className="relative mx-auto flex min-h-[460px] max-w-7xl items-center overflow-hidden rounded-3xl bg-cover bg-center px-6 py-16 text-white shadow-xl sm:px-12 lg:min-h-[520px] lg:px-20"
          style={{
            backgroundImage:
              "linear-gradient(110deg, rgba(15,23,42,0.97) 0%, rgba(76,29,149,0.88) 52%, rgba(8,145,178,0.45) 100%), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1800&auto=format&fit=crop&q=85')",
          }}
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-purple-400/30 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 backdrop-blur-sm">
              <Heart size={18} />
              About PixelMart
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Empowering Digital{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
                Creativity
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-200 sm:text-lg">
              PixelMart is a digital product marketplace built to connect
              talented creators with people looking for quality digital
              resources. Discover, create and grow with us.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-7 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Explore Products <ArrowRight size={19} />
              </Link>

              <Link
                href="/become-seller"
                className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Introduction */}
      <section className="bg-[#FFEDD5] px-6 py-20 dark:bg-[#30251D]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-bold tracking-widest text-orange-700 dark:text-orange-300">
              WHO WE ARE
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              A Marketplace Built for Digital Creators
            </h2>

            <div className="mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-orange-500 to-pink-500" />

            <p className="mt-6 leading-8 text-gray-700 dark:text-gray-300">
              PixelMart is designed to make buying and selling digital products
              simple and accessible. Our platform brings creators and customers
              together in one convenient digital marketplace.
            </p>

            <p className="mt-4 leading-8 text-gray-700 dark:text-gray-300">
              Whether you are looking for creative assets or want to share your
              own digital creations, PixelMart provides a place to discover
              opportunities and grow.
            </p>

            <Link
              href="/explore"
              className="mt-8 inline-flex items-center gap-2 font-bold text-purple-700 transition-all hover:gap-3 dark:text-cyan-300"
            >
              Discover Our Marketplace <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -left-4 -top-4 h-28 w-28 rounded-2xl bg-orange-300 dark:bg-orange-500/20" />

            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&auto=format&fit=crop&q=85"
              alt="Creative team collaborating"
              className="relative z-10 h-[340px] w-full rounded-3xl object-cover shadow-xl sm:h-[400px]"
            />

            <div className="absolute -bottom-5 -right-4 z-20 rounded-2xl bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] p-5 text-white shadow-xl">
              <Sparkles size={28} />
              <p className="mt-2 font-bold">
                Creativity Meets Opportunity
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-[#DBEAFE] px-6 py-20 dark:bg-[#17263C]">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-blue-200 bg-[#EFF6FF] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-blue-800 dark:bg-[#20344D]">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
              <Target size={32} />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold">
              Our Mission
            </h2>

            <p className="mt-4 leading-8 text-gray-700 dark:text-gray-300">
              Our mission is to create an accessible digital marketplace
              where creators can showcase their work and customers can
              discover useful, high-quality digital products.
            </p>
          </div>

          <div className="rounded-3xl border border-teal-200 bg-[#CCFBF1] p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-teal-800 dark:bg-[#193D3D]">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300">
              <Eye size={32} />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold">
              Our Vision
            </h2>

            <p className="mt-4 leading-8 text-gray-700 dark:text-gray-300">
              Our vision is to build a trusted digital marketplace that
              supports creativity, encourages innovation and creates
              opportunities for digital creators around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose PixelMart */}
      <section className="bg-[#D1FAE5] px-6 py-20 dark:bg-[#16352B]">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-bold tracking-widest text-emerald-700 dark:text-emerald-300">
              THE PIXELMART EXPERIENCE
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Why Choose PixelMart?
            </h2>

            <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
              We focus on making digital product discovery and selling
              convenient for everyone.
            </p>

            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className={`rounded-2xl border border-emerald-200/70 p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 ${feature.card}`}
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-700 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#FCE7F3] px-6 py-20 dark:bg-[#24172B]">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-bold tracking-widest text-pink-700 dark:text-pink-300">
              WHAT WE BELIEVE IN
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Our Core Values
            </h2>

            <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
              These values guide how we build and improve the PixelMart
              experience.
            </p>

            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className={`rounded-2xl border border-pink-200/70 p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 ${value.card}`}
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${value.color}`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-700 dark:text-gray-300">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#FEF9C3] px-6 py-20 dark:bg-[#302B1A]">
        <div className="mx-auto max-w-7xl">
          <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#0891B2] px-7 py-16 text-center text-white shadow-2xl sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-pink-400/30 blur-3xl" />

            <div className="relative z-10">
              <Store size={44} className="mx-auto" />

              <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl">
                Be Part of the PixelMart Community
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/85">
                Whether you want to discover digital products or share your
                creativity with the world, your journey starts here.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-purple-700 transition duration-300 hover:-translate-y-1 hover:bg-cyan-50"
                >
                  Explore Products <ArrowRight size={19} />
                </Link>

                <Link
                  href="/become-seller"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/60 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Become a Seller
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}