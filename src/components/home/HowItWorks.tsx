import Container from "@/components/shared/Container";
import SectionTitle from "@/components/shared/SectionTitle";

const steps = [
  {
    number: "01",
    icon: "🔍",
    title: "Discover Products",
    description:
      "Explore thousands of digital products and find the perfect assets for your creative projects.",
  },
  {
    number: "02",
    icon: "🛒",
    title: "Purchase Securely",
    description:
      "Choose your favorite product and complete your purchase through our secure payment system.",
  },
  {
    number: "03",
    icon: "📥",
    title: "Download Instantly",
    description:
      "Access your purchased digital products and download them securely whenever you need.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-[#1E293B] py-20 sm:py-24">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <Container>
        <div className="relative z-10">
          <div className="[&_h2]:text-white [&_p]:text-slate-300">
            <SectionTitle
              title="How PixelMart Works"
              subtitle="Getting your favorite digital products is simple. Follow these three easy steps."
            />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-slate-700/70 bg-slate-800/50 px-6 py-9 text-center shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/50 hover:bg-slate-800 hover:shadow-xl hover:shadow-cyan-950/30"
              >
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500/25 to-cyan-500/20 text-5xl ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110">
                  {step.icon}

                  <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-sm font-bold text-white shadow-lg">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-400">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute -right-8 top-12 z-20 hidden w-16 border-t-2 border-dashed border-cyan-400/50 md:block" />
                )}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}