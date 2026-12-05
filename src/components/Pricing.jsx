import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import DrinkMeButton from "./DrinkMeButton.jsx";

const PLANS = [
  {
    name: "Daily Drinker",
    price: "90",
    tagline: "For the one-cup-a-day loyalist",
    features: [
      "250g single-origin beans",
      "Roasted to order, delivered monthly",
      "Whole bean or ground to spec",
      "Brew guide included",
    ],
    featured: false,
  },
  {
    name: "Best Origin Coffee",
    price: "238",
    tagline: "Our most-poured subscription",
    features: [
      "2 × 250g rotating origins",
      "Fortnightly roast-to-door delivery",
      "Early access to micro-lots",
      "Tasting notes from the roaster",
      "Free delivery across Hong Kong",
    ],
    featured: true,
  },
  {
    name: "Café & Office",
    price: "880",
    tagline: "Wholesale, equipment & training",
    features: [
      "5kg+ monthly wholesale supply",
      "Grinder & espresso machine setup",
      "On-site barista training",
      "Dedicated account roaster",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 bg-[#0d1f18] py-24 sm:py-28 lg:py-32"
      aria-labelledby="pricing-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,198,165,0.08),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Choose how much coffee runs through your veins"
            intro="Straightforward monthly plans. Pause, skip or cancel anytime — no contracts, just coffee."
          />
        </Reveal>

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 140} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-500 sm:p-9 ${
                  plan.featured
                    ? "border-gold/60 bg-gradient-to-b from-gold/[0.14] to-cream/[0.04] shadow-[0_40px_80px_-40px_rgba(217,198,165,0.45)] lg:-translate-y-4"
                    : "border-gold/15 bg-cream/[0.04] hover:-translate-y-1 hover:border-gold/35"
                } backdrop-blur-xl`}
              >
                {plan.featured && (
                  <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1.5 font-heading text-[11px] font-black uppercase tracking-widest text-forest">
                    Most popular
                  </p>
                )}

                <h3 className="font-heading text-xl font-extrabold text-cream">
                  {plan.name}
                </h3>
                <p className="mt-1 font-body text-sm italic text-gold">
                  {plan.tagline}
                </p>

                <p className="mt-7 flex items-baseline gap-1.5">
                  <span className="font-body text-lg text-cream/60">HK$</span>
                  <span className="font-heading text-5xl font-black text-cream">
                    {plan.price}
                  </span>
                  <span className="font-body text-sm text-cream/60">
                    / month
                  </span>
                </p>

                <div
                  aria-hidden="true"
                  className="my-7 h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent"
                />

                <ul className="flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 font-body text-sm leading-relaxed text-cream/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[11px] font-bold text-gold"
                      >
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <DrinkMeButton
                    href="#contact"
                    className={plan.featured ? "w-full" : "w-full"}
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center font-body text-sm text-cream/60">
            All prices in HKD and include island-wide delivery. Wholesale
            invoicing available for cafés and offices.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
