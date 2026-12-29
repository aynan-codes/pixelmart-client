import Container from "@/components/shared/Container";
import SectionTitle from "@/components/shared/SectionTitle";

const reviews = [
  {
    id: "1",
    name: "James Anderson",
    role: "Web Developer",
    avatar: "👨‍💻",
    rating: 5,
    review:
      "PixelMart has made finding quality UI kits incredibly easy. The products are excellent and the buying experience is smooth.",
    color: "bg-blue-100 dark:bg-blue-950/40",
    border: "hover:border-blue-400",
    avatarColor: "bg-blue-200 dark:bg-blue-900/60",
  },
  {
    id: "2",
    name: "Sophia Martinez",
    role: "Graphic Designer",
    avatar: "👩‍🎨",
    rating: 5,
    review:
      "I love the variety of creative assets available here. It saves me time and helps me focus more on my design work.",
    color: "bg-emerald-100 dark:bg-emerald-950/40",
    border: "hover:border-emerald-400",
    avatarColor: "bg-emerald-200 dark:bg-emerald-900/60",
  },
  {
    id: "3",
    name: "Michael Brown",
    role: "Digital Creator",
    avatar: "👨‍🎨",
    rating: 5,
    review:
      "Selling my digital products on PixelMart has been a great experience. The platform is simple and creator-friendly.",
    color: "bg-violet-100 dark:bg-violet-950/40",
    border: "hover:border-violet-400",
    avatarColor: "bg-violet-200 dark:bg-violet-900/60",
  },
];

export default function CustomerReviews() {
  return (
    <section className="relative isolate overflow-hidden bg-[#DBEAFE] py-20 sm:py-24 dark:bg-[#17263C]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl dark:bg-cyan-700/10" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-700/10" />

      <Container>
        <div className="relative z-10">
          <SectionTitle
            title="What Our Customers Say"
            subtitle="Hear from creators and customers who are part of the PixelMart community."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className={`group rounded-2xl border border-white/80 bg-white/90 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900 ${review.border}`}
              >
                <div className="flex items-center gap-1 text-xl text-amber-500">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>

                <div className={`mt-5 inline-flex rounded-lg px-3 py-2 text-sm font-bold text-slate-700 dark:text-slate-200 ${review.color}`}>
                  Verified Customer
                </div>

                <p className="mt-5 text-sm leading-8 text-slate-600 dark:text-slate-300">
                  “{review.review}”
                </p>

                <div className="mt-7 flex items-center gap-4 border-t border-slate-100 pt-5 dark:border-slate-700">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${review.avatarColor}`}>
                    {review.avatar}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">
                      {review.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {review.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}