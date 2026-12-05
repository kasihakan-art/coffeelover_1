import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import DrinkMeButton from "./DrinkMeButton.jsx";

const FEATURES = [
  {
    icon: "🌱",
    title: "Worked with local farmers",
    copy: "Long-term partnerships with growers in the New Territories and beyond — fair prices, transparent lots, and beans we know by name.",
  },
  {
    icon: "🔥",
    title: "Roasted in small batches",
    copy: "Every batch is roasted to profile in our Hong Kong roastery, then rested, tasted, and only shipped once it sings.",
  },
  {
    icon: "🚚",
    title: "Fresh within 48 hours",
    copy: "Roast-to-door in two days flat. Ground to your brewer or left whole — your call, every order.",
  },
  {
    icon: "🤝",
    title: "Cafés, offices & homes",
    copy: "From a single bag on your kitchen counter to a full wholesale programme with equipment and barista training.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 bg-forest py-24 sm:py-28 lg:py-32"
      aria-labelledby="services-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What we pour"
            title="One obsession, served four ways"
            intro="Coffee is our only service — because it deserves all of our attention. Here is what working with ABC Hong Kong Limited actually looks like."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 120}>
              <article className="group relative flex h-full flex-col rounded-3xl border border-gold/15 bg-cream/[0.04] p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-cream/[0.07] hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-2xl transition-all duration-500 group-hover:rotate-6 group-hover:bg-gold/20"
                >
                  {feature.icon}
                </span>
                <h3 className="mt-6 font-heading text-lg font-extrabold text-cream">
                  {feature.title}
                </h3>
                <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-cream/70">
                  {feature.copy}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-6 block h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-full"
                />
              </article>
            </Reveal>
          ))}
        </div>

        {/* Signature offering banner */}
        <Reveal delay={150}>
          <div className="mt-14 flex flex-col items-center gap-7 rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/[0.12] to-transparent p-8 text-center backdrop-blur-xl sm:p-12">
            <p className="font-body text-lg italic text-gold sm:text-xl">
              “Coffee is my life” — so we sell exactly one thing, and we sell it
              properly.
            </p>
            <h3 className="font-heading text-2xl font-extrabold text-cream sm:text-3xl">
              Our signature house coffee, picked for you
            </h3>
            <DrinkMeButton size="lg" href="#pricing" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
