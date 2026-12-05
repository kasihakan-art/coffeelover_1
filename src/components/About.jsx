import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-32 bg-sand py-20 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        {/* Arch photo with offset gold arch outline */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -left-6 top-10 hidden h-[calc(100%-5rem)] w-44 rounded-t-full border-[12px] border-gold-deep sm:-left-12 sm:block"
            />
            <img
              src={`${import.meta.env.BASE_URL}images/barista.jpg`}
              alt="An ABC roaster pouring latte art at the bar"
              loading="lazy"
              className="relative w-full rounded-t-[9rem] rounded-b-[2rem] rounded-bl-[2rem] object-cover shadow-[0_45px_80px_-45px_rgba(18,39,30,0.7)] sm:rounded-t-[11rem]"
            />
          </div>
        </Reveal>

        {/* Story */}
        <div>
          <Reveal>
            <h2
              id="about-heading"
              className="font-heading text-4xl font-black text-forest sm:text-5xl"
            >
              <span className="text-gold-ink">About</span> Us
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-6 space-y-5 font-body text-base leading-relaxed text-forest/75 sm:text-lg">
              <p>
                At ABC Hong Kong Limited, we believe coffee is more than just a
                drink — it's a daily ritual, a moment of calm, and a reason to
                connect.
              </p>
              <p>
                We are a coffee provider company worked with local farmers —
                long-term partners whose harvests we follow season by season,
                lot by lot, paying fair prices for exceptional cherries.
              </p>
              <p>
                Our menu brings your favourite classics together with a personal
                twist: rich flavours, honest sourcing, and a touch of love in
                every cup we roast and pour.
              </p>
              <p className="font-body italic text-forest">
                Step into ABC — and feel right at home.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
