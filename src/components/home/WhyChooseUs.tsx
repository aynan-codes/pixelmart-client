import Container from "@/components/shared/Container";
import SectionTitle from "@/components/shared/SectionTitle";

const benefits = [
  {
    icon: "🛡️",
    title: "Secure Transactions",
    description:
      "Enjoy secure and reliable payments with trusted payment processing and protected transactions.",
    color: "bg-purple-100 dark:bg-purple-950/50",
    accent: "group-hover:text-purple-700 dark:group-hover:text-purple-400",
  },
  {
    icon: "⚡",
    title: "Instant Downloads",
    description:
      "Get immediate access to your purchased digital products without waiting.",
    color: "bg-cyan-100 dark:bg-cyan-950/50",
    accent: "group-hover:text-cyan-700 dark:group-hover:text-cyan-400",
  },
  {
    icon: "🎨",
    title: "Quality Products",
    description:
      "Discover carefully reviewed digital assets created by talented professionals.",
    color: "bg-orange-100 dark:bg-orange-950/50",
    accent: "group-hover:text-orange-700 dark:group-hover:text-orange-400",
  },
  {
    icon: "🤝",
    title: "Creator Community",
    description:
      "Connect with creative sellers and discover fresh ideas from a growing community.",
    color: "bg-pink-100 dark:bg-pink-950/50",
    accent: "group-hover:text-pink-700 dark:group-hover:text-pink-400",
  },
  {
    icon: "💰",
    title: "Earn as a Seller",
    description:
      "Turn your creativity into income by selling your digital products on PixelMart.",
    color: "bg-amber-100 dark:bg-amber-950/50",
    accent: "group-hover:text-amber-700 dark:group-hover:text-amber-400",
  },
  {
    icon: "💬",
    title: "Dedicated Support",
    description:
      "Get helpful assistance whenever you need guidance with your marketplace experience.",
    color: "bg-blue-100 dark:bg-blue-950/50",
    accent: "group-hover:text-blue-700 dark:group-hover:text-blue-400",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative isolate overflow-hidden bg-[#FFF1E6] py-20 sm:py-24 dark:bg-[#241B27]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-pink-300/30 blur-3xl dark:bg-pink-700/10" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-orange-300/30 blur-3xl dark:bg-orange-700/10" />

      <Container>
        <div className="relative z-10">
          <SectionTitle
            title="Why Choose PixelMart?"
            subtitle="Everything you need to discover, purchase, and sell digital products in one trusted marketplace."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="group rounded-2xl border border-pink-200/80 bg-[#FCE7F3] p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-300 hover:shadow-xl hover:shadow-pink-900/10 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-purple-600"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${benefit.color}`}
                >
                  {benefit.icon}
                </div>

                <h3 className={`mt-5 text-lg font-bold text-slate-900 transition-colors dark:text-white ${benefit.accent}`}>
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {benefit.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}