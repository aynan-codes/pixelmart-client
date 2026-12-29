import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Users } from "lucide-react";

const creators = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "UI/UX Designer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop",
    products: 24,
    rating: 4.9,
    description: "Creating modern UI kits and beautiful digital experiences.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Graphic Designer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop",
    products: 18,
    rating: 4.8,
    description: "Specializing in creative graphics and branding resources.",
  },
  {
    id: 3,
    name: "David Wilson",
    role: "Web Developer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop",
    products: 32,
    rating: 5.0,
    description: "Building premium templates and developer resources.",
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Digital Artist",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=500&h=500&fit=crop",
    products: 15,
    rating: 4.9,
    description: "Designing unique illustrations and digital artwork.",
  },
  {
    id: 5,
    name: "Michael Brown",
    role: "Content Creator",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    products: 21,
    rating: 4.7,
    description: "Creating useful content templates for modern creators.",
  },
  {
    id: 6,
    name: "Sophia Martinez",
    role: "Brand Designer",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=500&fit=crop",
    products: 27,
    rating: 4.9,
    description: "Helping businesses build memorable visual identities.",
  },
];

export default function CreatorsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 dark:bg-[#0F172A]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700 dark:bg-purple-500/10 dark:text-purple-300">
            Meet Our Community
          </span>

          <h1 className="mb-4 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Discover Talented{" "}
            <span className="text-purple-600">Creators</span>
          </h1>

          <p className="text-gray-600 dark:text-gray-400">
            Explore talented creators and discover high-quality digital
            products made by professionals around the world.
          </p>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            { label: "Talented Creators", value: "500+", icon: Users },
            { label: "Digital Products", value: "2,000+", icon: Star },
            { label: "Customer Rating", value: "4.9/5", icon: Star },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center dark:border-gray-700 dark:bg-slate-900"
              >
                <Icon className="mx-auto mb-3 h-7 w-7 text-purple-600" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {creators.map((creator) => (
            <article
              key={creator.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-slate-900"
            >
              <div className="relative mx-auto mb-5 h-28 w-28 overflow-hidden rounded-full ring-4 ring-purple-100 dark:ring-purple-500/20">
                <Image
                  src={creator.image}
                  alt={creator.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {creator.name}
              </h2>

              <p className="mt-1 text-sm font-medium text-purple-600 dark:text-purple-400">
                {creator.role}
              </p>

              <p className="mx-auto mt-4 min-h-12 max-w-sm text-sm leading-6 text-gray-600 dark:text-gray-400">
                {creator.description}
              </p>

              <div className="my-5 flex items-center justify-center gap-6 border-y border-gray-100 py-4 text-sm dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-300">
                  {creator.products} Products
                </span>

                <span className="flex items-center gap-1 font-semibold text-gray-700 dark:text-gray-200">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {creator.rating}
                </span>
              </div>

              <Link
                href={`/creators/${creator.id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
              >
                View Profile
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}