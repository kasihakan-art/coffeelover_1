import Reveal from "./Reveal.jsx";
import DrinkMeButton from "./DrinkMeButton.jsx";

/** Mid-page conversion band. */
export default function CtaBanner() {
  return (
    <section
      aria-label="Order call to action"
      className="relative overflow-hidden bg-gradient-to-r from-gold via-[#efe2cb] to-gold-deep py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(45deg,#12271E_0_2px,transparent_2px_14px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full border-2 border-forest/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full border-2 border-forest/15"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 px-5 text-center sm:px-8">
        <Reveal>
          <p className="font-body text-sm italic tracking-wide text-forest/70">
            Your blood type, if you were asking: single origin.
          </p>
          <h2 className="mt-4 font-heading text-3xl font-black leading-tight text-forest sm:text-5xl">
            Thirsty yet? The kettle is already on.
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-forest/80 sm:text-lg">
            Join the coffee lovers who start every morning with ABC Hong Kong
            Limited — roasted fresh, delivered fast, brewed to perfection.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <DrinkMeButton
              size="lg"
              href="#pricing"
              className="!bg-forest !text-gold shadow-[0_16px_40px_-14px_rgba(18,39,30,0.8)] hover:!bg-[#0a1712] hover:!text-cream"
            />
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border-2 border-forest/40 px-8 py-4 font-heading text-base font-extrabold tracking-wide text-forest transition-all duration-300 hover:border-forest hover:bg-forest/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-gold"
            >
              Talk to a roaster
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
