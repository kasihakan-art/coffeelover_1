import Counter from "./Counter.jsx";
import DrinkMeButton from "./DrinkMeButton.jsx";

const BADGES = [
  { label: "House Blend", className: "-left-4 top-12 -rotate-3 sm:-left-8" },
  { label: "4.8 ★", className: "-right-3 top-1/3 rotate-2 sm:-right-6" },
  { label: "12K+ cups", className: "-left-3 bottom-10 rotate-1 sm:-left-6" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-forest pt-36 pb-16 sm:pt-44 sm:pb-20"
      aria-labelledby="hero-heading"
    >
      {/* Warm radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(217,198,165,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(27,58,44,0.95),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.25em] text-gold">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            Farm-direct coffee · Hong Kong
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-4xl font-black leading-[1.08] text-cream sm:text-5xl lg:text-6xl"
          >
            Coffee is my life.
            <span className="mt-1 block text-gold">Coffee = blood.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-md font-body text-base leading-relaxed text-cream/75 sm:text-lg lg:mx-0">
            Fuel your focus and lift your mood with farm-direct specialty
            coffee — grown with local farmers, roasted fresh in Hong Kong.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <DrinkMeButton href="#contact" className="shadow-none" />
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-cream px-7 py-3 font-heading text-base font-extrabold tracking-wide text-gold-ink shadow-[0_14px_35px_-16px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              See Plans
            </a>
          </div>
        </div>

        {/* Visual: gold circle + coffee + floating badges */}
        <div className="relative mx-auto w-64 sm:w-80 lg:w-[24rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-full border border-gold/20"
          />
          <div className="relative aspect-square">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ecd9b4] via-gold to-gold-deep shadow-[0_45px_90px_-40px_rgba(217,198,165,0.55)]"
            />
            <img
              src={`${import.meta.env.BASE_URL}images/hero-coffee.jpg`}
              alt="Iced latte in a tall glass, an ABC Hong Kong signature pour"
              className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-full object-cover"
              loading="eager"
            />
            {BADGES.map((badge) => (
              <span
                key={badge.label}
                className={`absolute ${badge.className} rounded-full bg-white px-5 py-2.5 font-heading text-sm font-extrabold text-gold-ink shadow-[0_16px_35px_-14px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-105 sm:text-base`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Animated counters */}
      <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-gold/15 pt-9 sm:grid-cols-4">
          <Counter value={12} suffix="+" label="Local partner farms" />
          <Counter value={48} suffix="h" label="Roast-to-door window" />
          <Counter value={3200} suffix="+" label="Cups poured monthly" />
          <Counter value={100} suffix="%" label="Single-origin beans" />
        </dl>
      </div>
    </section>
  );
}
