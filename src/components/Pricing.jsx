import { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import DrinkMeButton from "./DrinkMeButton.jsx";

const TABS = ["All Plans", "For Home", "For Office"];

const PLANS = [
  {
    name: "Daily Drinker",
    price: "90",
    image: `${import.meta.env.BASE_URL}images/bag.jpg`,
    alt: "Kraft bags of freshly roasted ABC house coffee",
    audience: "For Home",
    popular: false,
    description:
      "250g single-origin beans, roasted to order and delivered monthly. Whole bean or ground to spec, brew guide included.",
  },
  {
    name: "Best Origin Coffee",
    price: "238",
    image: `${import.meta.env.BASE_URL}images/hero-coffee.jpg`,
    alt: "An iced latte poured from ABC's rotating single origins",
    audience: "For Home",
    popular: true,
    description:
      "2 × 250g rotating origins, fortnightly roast-to-door delivery, early micro-lot access and tasting notes from the roaster.",
  },
  {
    name: "Café & Office",
    price: "880",
    image: `${import.meta.env.BASE_URL}images/beans.jpg`,
    alt: "Freshly roasted wholesale beans from ABC Hong Kong",
    audience: "For Office",
    popular: false,
    description:
      "5kg+ monthly wholesale supply, grinder & espresso machine setup, on-site barista training and a dedicated account roaster.",
  },
];

export default function Pricing() {
  const [tab, setTab] = useState(TABS[0]);
  const visible =
    tab === TABS[0] ? PLANS : PLANS.filter((p) => p.audience === tab);

  return (
    <section
      id="pricing"
      className="scroll-mt-32 bg-white pb-24 sm:pb-28"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            title={
              <>
                Our <span className="text-gold-ink">Signature</span> Plans
              </>
            }
            intro="Straightforward monthly plans — pause, skip or cancel anytime. No contracts, just coffee."
          />
        </Reveal>

        {/* Filter tabs */}
        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Filter plans by audience"
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {TABS.map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-6 py-2.5 font-heading text-sm font-bold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2 ${
                    active
                      ? "bg-forest text-cream shadow-[0_14px_30px_-14px_rgba(18,39,30,0.7)]"
                      : "bg-forest/5 text-forest/70 hover:bg-sand hover:text-forest"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Plan cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 120} className="h-full">
              <article className="group flex h-full flex-col rounded-[1.75rem] border border-forest/10 bg-white p-4 pb-6 shadow-[0_25px_55px_-35px_rgba(18,39,30,0.5)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_38px_70px_-35px_rgba(18,39,30,0.6)]">
                <div className="relative overflow-hidden rounded-[1.4rem]">
                  <img
                    src={plan.image}
                    alt={plan.alt}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gold text-base text-forest shadow-md"
                  >
                    ★
                  </span>
                  {plan.popular && (
                    <span className="absolute left-3 top-3 rounded-full bg-forest px-3.5 py-1.5 font-heading text-[11px] font-extrabold uppercase tracking-widest text-cream shadow-md">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col px-2.5 pt-5">
                  <h3 className="font-heading text-xl font-extrabold text-forest">
                    {plan.name}
                  </h3>
                  <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-forest/65">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-3">
                    <p>
                      <span className="font-heading text-sm font-bold text-forest/70">
                        HK$
                      </span>{" "}
                      <span className="font-heading text-3xl font-black text-gold-ink">
                        {plan.price}
                      </span>{" "}
                      <span className="font-body text-xs text-forest/70">
                        / month
                      </span>
                    </p>
                    <DrinkMeButton size="sm" href="#contact" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center font-body text-sm text-forest/65">
            All prices in HKD with island-wide delivery. Wholesale invoicing
            available for cafés and offices.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
