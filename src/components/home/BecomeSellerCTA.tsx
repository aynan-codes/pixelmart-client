import Link from "next/link";
import Container from "@/components/shared/Container";

export default function BecomeSellerCTA() {
  return (
    <section className="relative overflow-hidden bg-[#FEF3C7] py-20 sm:py-24 dark:bg-[#21172B]">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#0891B2] px-6 py-16 text-center text-white shadow-2xl shadow-purple-900/20 sm:px-12 lg:py-24">
          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-pink-400/30 blur-3xl" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-300/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-sm font-semibold shadow-lg backdrop-blur-md">
              🚀 Start Your Journey Today
            </span>

            <h2 className="mt-7 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Turn Your Creativity
              <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-white to-pink-200 bg-clip-text text-transparent">
                Into Income
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/85 sm:text-base">
              Join PixelMart as a seller, showcase your digital creations, and
              reach customers who are looking for products just like yours.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/become-seller"
                className="rounded-xl bg-white px-8 py-4 font-bold text-purple-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-50 hover:shadow-2xl"
              >
                Become a Seller →
              </Link>

              <Link
                href="/explore"
                className="rounded-xl border border-white/50 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                Explore Products
              </Link>
            </div>

            <p className="mt-7 text-xs font-medium tracking-wide text-white/75">
              Share your talent. Grow your audience. Earn from your creativity.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}