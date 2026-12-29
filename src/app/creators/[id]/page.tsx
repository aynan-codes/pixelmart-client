import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Briefcase, Star } from "lucide-react";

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

export default async function CreatorDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const creator = creators.find((item) => item.id === Number(id));

  if (!creator) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 dark:bg-[#0F172A]">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Creator Not Found
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Sorry, we could not find this creator.
          </p>
          <Link
            href="/creators"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Creators
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-16 dark:bg-[#0F172A]">
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/creators"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 dark:text-purple-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Creators
        </Link>

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-slate-900">
          <div className="h-36 bg-gradient-to-r from-purple-700 via-purple-500 to-cyan-500" />

          <div className="px-6 pb-10 sm:px-10">
            <div className="-mt-16 flex flex-col items-center text-center sm:flex-row sm:items-end sm:text-left">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-lg dark:border-slate-900">
                <Image
                  src={creator.image}
                  alt={creator.name}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 sm:ml-6">
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                  {creator.name}
                </h1>
                <p className="mt-2 font-medium text-purple-600 dark:text-purple-400">
                  {creator.role}
                </p>
              </div>
            </div>

            <p className="mt-8 max-w-2xl leading-7 text-gray-600 dark:text-gray-300">
              {creator.description} Discover this creator&apos;s work and
              explore their collection of premium digital products on
              PixelMart.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-gray-50 p-5 text-center dark:bg-slate-800">
                <Briefcase className="mx-auto mb-2 h-6 w-6 text-purple-600" />
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {creator.products}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Products
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-5 text-center dark:bg-slate-800">
                <Star className="mx-auto mb-2 h-6 w-6 fill-yellow-400 text-yellow-400" />
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {creator.rating}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Average Rating
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-5 text-center dark:bg-slate-800">
                <Briefcase className="mx-auto mb-2 h-6 w-6 text-cyan-600" />
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  Verified
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Creator Status
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/creators"
                className="rounded-lg border border-gray-300 px-6 py-3 text-center font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-slate-800"
              >
                All Creators
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}