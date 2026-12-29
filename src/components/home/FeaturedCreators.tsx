import Link from "next/link";
import Container from "@/components/shared/Container";
import SectionTitle from "@/components/shared/SectionTitle";

const creators = [
  {
    id: "1",
    name: "Alex Morgan",
    role: "UI/UX Designer",
    products: 48,
    sales: "2.5K+",
    avatar: "👨‍🎨",
    color: "bg-purple-100 dark:bg-purple-950/50",
  },
  {
    id: "2",
    name: "Sarah Williams",
    role: "Graphic Designer",
    products: 36,
    sales: "1.8K+",
    avatar: "👩‍🎨",
    color: "bg-cyan-100 dark:bg-cyan-950/50",
  },
  {
    id: "3",
    name: "Daniel Smith",
    role: "Web Developer",
    products: 52,
    sales: "3.2K+",
    avatar: "👨‍💻",
    color: "bg-indigo-100 dark:bg-indigo-950/50",
  },
  {
    id: "4",
    name: "Emma Wilson",
    role: "Digital Creator",
    products: 29,
    sales: "1.4K+",
    avatar: "👩‍💻",
    color: "bg-fuchsia-100 dark:bg-fuchsia-950/50",
  },
];

export default function FeaturedCreators() {
  return (
    <section className="relative isolate overflow-hidden bg-[#EDE9FE] py-20 sm:py-24 dark:bg-[#211A35]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-purple-300/40 blur-3xl dark:bg-purple-600/10" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl dark:bg-cyan-600/10" />

      <Container>
        <div className="relative z-10">
          <SectionTitle
            title="Meet Our Top Creators"
            subtitle="Discover talented creators sharing their amazing digital products with the PixelMart community."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {creators.map((creator) => (
              <article
                key={creator.id}
                className="group rounded-2xl border border-purple-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-900/10 dark:border-purple-900/60 dark:bg-slate-900 dark:hover:border-purple-600"
              >
                <div
                  className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full text-5xl ring-4 ring-purple-100 transition-transform duration-300 group-hover:scale-110 dark:ring-purple-900/50 ${creator.color}`}
                >
                  {creator.avatar}
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 transition-colors group-hover:text-purple-700 dark:text-white dark:group-hover:text-purple-400">
                  {creator.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                  {creator.role}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 border-y border-purple-100 py-4 dark:border-slate-700">
                  <div>
                    <p className="text-xl font-extrabold text-purple-700 dark:text-purple-400">
                      {creator.products}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Products</p>
                  </div>

                  <div>
                    <p className="text-xl font-extrabold text-cyan-700 dark:text-cyan-400">
                      {creator.sales}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Sales</p>
                  </div>
                </div>

                <Link
                  href={`/creators/${creator.id}`}
                  className="mt-5 block rounded-xl border border-purple-300 px-4 py-2.5 text-sm font-semibold text-purple-700 transition-all hover:border-purple-600 hover:bg-purple-600 hover:text-white dark:border-purple-700 dark:text-purple-300 dark:hover:bg-purple-600 dark:hover:text-white"
                >
                  View Profile →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}