import { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const FIELD_CLASSES =
  "w-full rounded-xl border border-gold/25 bg-forest/60 px-4 py-3.5 font-body text-sm text-cream placeholder:text-cream/40 backdrop-blur-md transition-all duration-300 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 sm:text-base";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    plan: "",
    message: "",
  });

  const handleChange = (e) => {
    setSent(false);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", plan: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 bg-forest py-24 sm:py-28 lg:py-32"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(217,198,165,0.1),transparent_55%)]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Left: pitch + details */}
        <div>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Get in touch"
              title="Let's put better coffee in your cup"
              intro="Tell us how you drink it — one bag a month or a hundred kilos a week — and we'll take it from the farm to your door."
            />
          </Reveal>

          <Reveal delay={150}>
            <dl className="mt-12 space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                <dt className="flex shrink-0 items-center gap-3 font-heading text-sm font-extrabold uppercase tracking-widest text-gold">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-lg"
                  >
                    ☕
                  </span>
                  Roastery &amp; tastings
                </dt>
                <dd className="mt-1 font-body text-sm leading-relaxed text-cream/75 sm:mt-3">
                  18 Wing Lok Street, Sheung Wan, Hong Kong
                  <br />
                  Mon–Sat, 9:00–18:00
                </dd>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                <dt className="flex shrink-0 items-center gap-3 font-heading text-sm font-extrabold uppercase tracking-widest text-gold">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-lg"
                  >
                    ✉️
                  </span>
                  Wholesale &amp; orders
                </dt>
                <dd className="mt-1 font-body text-sm leading-relaxed text-cream/75 sm:mt-3">
                  <a
                    href="mailto:hello@abchongkong.com"
                    className="underline decoration-gold/40 underline-offset-4 transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:text-gold"
                  >
                    hello@abchongkong.com
                  </a>
                  <br />
                  +852 2123 4567
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Right: glass contact form */}
        <Reveal delay={120}>
          <form
            onSubmit={handleSubmit}
            aria-label="Contact ABC Hong Kong Limited"
            className="rounded-3xl border border-gold/25 bg-cream/[0.06] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-9"
          >
            <h3 className="font-heading text-xl font-extrabold text-cream sm:text-2xl">
              Start your order
            </h3>
            <p className="mt-2 font-body text-sm text-cream/70">
              We reply within one business day.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-heading text-xs font-bold uppercase tracking-widest text-gold"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={FIELD_CLASSES}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-heading text-xs font-bold uppercase tracking-widest text-gold"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={FIELD_CLASSES}
                />
              </div>

              <div>
                <label
                  htmlFor="plan"
                  className="mb-2 block font-heading text-xs font-bold uppercase tracking-widest text-gold"
                >
                  Interested in
                </label>
                <select
                  id="plan"
                  name="plan"
                  value={form.plan}
                  onChange={handleChange}
                  className={`${FIELD_CLASSES} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22%23D9C6A5%22 stroke-width=%222%22><path stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M19 9l-7 7-7-7%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-11`}
                >
                  <option value="" className="bg-forest text-cream">
                    Select a plan
                  </option>
                  <option value="daily" className="bg-forest text-cream">
                    Daily Drinker — HK$90/mo
                  </option>
                  <option value="blood" className="bg-forest text-cream">
                    Best Origin Coffee — HK$238/mo
                  </option>
                  <option value="office" className="bg-forest text-cream">
                    Café &amp; Office — HK$880/mo
                  </option>
                  <option value="wholesale" className="bg-forest text-cream">
                    Wholesale enquiry
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-heading text-xs font-bold uppercase tracking-widest text-gold"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How do you take your coffee?"
                  className={`${FIELD_CLASSES} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-heading text-base font-extrabold tracking-wide text-forest shadow-[0_12px_35px_-12px_rgba(217,198,165,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              Send it over
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`mt-4 text-center font-body text-sm transition-all duration-300 ${
                sent ? "text-gold opacity-100" : "opacity-0"
              }`}
            >
              {sent
                ? "Thanks — your message is on its way. We'll reply within one business day."
                : "\u00A0"}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
