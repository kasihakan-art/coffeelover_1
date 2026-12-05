import Counter from "./Counter.jsx";
import DrinkMeButton from "./DrinkMeButton.jsx";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-forest pt-28 pb-28 sm:pt-32 sm:pb-32"
      aria-labelledby="hero-heading"
    >
      {/* Layered atmosphere: radial glows + bean-ring ornament */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,198,165,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(27,58,44,0.9),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full border border-gold/15 sm:-right-20 sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/3 h-64 w-64 rounded-full border border-gold/10 sm:h-80 sm:w-80"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/10 px-5 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.3em] text-gold backdrop-blur-sm sm:text-xs">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold"
            />
            Farm-direct coffee · Hong Kong
          </p>

          <h1
            id="hero-heading"
            className="mt-7 font-heading text-[2.6rem] font-black leading-[1.05] text-cream sm:text-6xl lg:text-7xl"
          >
            Coffee is my life.
            <span className="mt-2 block bg-gradient-to-r from-gold via-[#f0e3cc] to-gold-deep bg-clip-text text-transparent">
              Coffee = blood.
            </span>
          </h1>

          <p className="mt-7 max-w-xl font-body text-lg leading-relaxed text-cream/80 sm:text-xl">
            ABC Hong Kong Limited is a coffee provider company that works hand
            in hand with local farmers — from the cherry to your cup, roasted
            fresh and delivered across Hong Kong.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <DrinkMeButton size="lg" href="#pricing" />
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full border border-gold/40 px-7 py-3.5 font-heading text-sm font-bold tracking-wide text-gold transition-all duration-300 hover:border-gold hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:text-base"
            >
              Explore our craft
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>

          {/* Animated counters */}
          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-8 border-t border-gold/15 pt-9 sm:grid-cols-4">
            <Counter value={12} suffix="+" label="Local partner farms" />
            <Counter value={48} suffix="h" label="Roast-to-door window" />
            <Counter value={3200} suffix="+" label="Cups poured monthly" />
            <Counter value={100} suffix="%" label="Single-origin beans" />
          </dl>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gold/70 transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:text-gold sm:flex"
      >
        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span
          aria-hidden="true"
          className="flex h-9 w-5 items-start justify-center rounded-full border border-gold/40 p-1"
        >
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
        </span>
      </a>
    </section>
  );
}
