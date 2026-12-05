import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const FEATURES = [
  {
    icon: "🌱",
    title: "Worked with local farmers",
    copy: "Fair, transparent lots from growers we know by name — season after season.",
  },
  {
    icon: "🔥",
    title: "Roasted in small batches",
    copy: "Roasted to profile in our Hong Kong roastery, rested, tasted, shipped.",
  },
  {
    icon: "🚚",
    title: "Fresh within 48 hours",
    copy: "Roast-to-door in two days flat, ground to your brewer or whole bean.",
  },
  {
    icon: "🤝",
    title: "Cafés, offices & homes",
    copy: "From one bag on your counter to a full wholesale programme.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-32 bg-white py-20 sm:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            title={
              <>
                One obsession,{" "}
                <span className="text-gold-ink">served four ways</span>
              </>
            }
            intro="Coffee is our only service — because it deserves all of our attention. Here is what working with ABC Hong Kong Limited looks like."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 110}>
              <article className="group h-full rounded-[1.75rem] border border-forest/10 bg-white p-7 shadow-[0_18px_45px_-30px_rgba(18,39,30,0.45)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_30px_60px_-30px_rgba(18,39,30,0.55)]">
                <span
                  aria-hidden="true"
                  className="flex h-13 w-13 items-center justify-center rounded-full bg-sand text-2xl transition-transform duration-500 group-hover:-rotate-12"
                >
                  {feature.icon}
                </span>
                <h3 className="mt-5 font-heading text-lg font-extrabold text-forest">
                  {feature.title}
                </h3>
                <p className="mt-2.5 font-body text-sm leading-relaxed text-forest/65">
                  {feature.copy}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
