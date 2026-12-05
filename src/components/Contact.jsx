import { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const FIELD_CLASSES =
  "w-full rounded-2xl border border-forest/25 bg-white px-4 py-3.5 font-body text-sm text-forest placeholder:text-forest/65 transition-all duration-300 focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/50 sm:text-base";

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
      className="scroll-mt-32 bg-white pb-28 pt-4 sm:pt-8"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            title={
              <>
                Place your <span className="text-gold-ink">order</span>
              </>
            }
            intro="Tell us how you drink it — one bag a month or a hundred kilos a week — and we'll take it from the farm to your door."
          />
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-[0_50px_90px_-50px_rgba(18,39,30,0.6)] lg:grid lg:grid-cols-2">
            {/* Form */}
            <div className="p-7 sm:p-10">
              <form
                onSubmit={handleSubmit}
                aria-label="Order ABC Hong Kong Limited coffee"
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-heading text-sm font-extrabold text-forest"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={FIELD_CLASSES}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-heading text-sm font-extrabold text-forest"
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
                    placeholder="Enter your email"
                    className={FIELD_CLASSES}
                  />
                </div>

                <div>
                  <label
                    htmlFor="plan"
                    className="mb-2 block font-heading text-sm font-extrabold text-forest"
                  >
                    Interested in
                  </label>
                  <select
                    id="plan"
                    name="plan"
                    value={form.plan}
                    onChange={handleChange}
                    className={`${FIELD_CLASSES} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22%23B9A07A%22 stroke-width=%222%22><path stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M19 9l-7 7-7-7%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-11`}
                  >
                    <option value="">Select a plan</option>
                    <option value="daily">Daily Drinker — HK$90/mo</option>
                    <option value="blood">Best Origin Coffee — HK$238/mo</option>
                    <option value="office">Café &amp; Office — HK$880/mo</option>
                    <option value="wholesale">Wholesale enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-heading text-sm font-extrabold text-forest"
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

                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-deep px-9 py-3.5 font-heading text-base font-extrabold tracking-wide text-forest shadow-[0_18px_40px_-16px_rgba(185,160,122,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2"
                >
                  Drink me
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
                  className={`font-body text-sm text-gold-ink transition-all duration-300 ${
                    sent ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {sent
                    ? "Thanks — your order request is on its way. We'll reply within one business day."
                    : "\u00A0"}
                </p>
              </form>
            </div>

            {/* Photo */}
            <div className="relative hidden min-h-[26rem] lg:block">
              <img
                src={`${import.meta.env.BASE_URL}images/flatlay.jpg`}
                alt="A cup of ABC latte art and a croissant on a café table"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent"
              />
              <p className="absolute bottom-6 left-6 right-6 rounded-2xl bg-cream/90 px-5 py-4 font-body text-sm italic leading-relaxed text-forest backdrop-blur-sm">
                “Roasted Monday, on your desk by Wednesday — that's the ABC
                promise.”
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
