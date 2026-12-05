import { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const FAQS = [
  {
    q: "Where do your beans come from?",
    a: "We are a coffee provider company that works directly with local farmers — including growers in the New Territories — alongside trusted long-term partners abroad. Every lot is traceable to its farm, and we publish the harvest details on each bag.",
  },
  {
    q: "How fresh is the coffee when it arrives?",
    a: "We roast to order and aim for roast-to-door within 48 hours anywhere in Hong Kong. Coffee is best between day 4 and day 21 after roasting, so your first cup lands right in the sweet spot.",
  },
  {
    q: "Can I pause or cancel my subscription?",
    a: "Yes. Plans are month-to-month: pause, skip a delivery, change your grind or cancel from your account at any time — no lock-in, no penalties.",
  },
  {
    q: "Do you supply cafés and offices?",
    a: "We do. Our Café & Office plan includes wholesale beans, equipment setup, barista training and a dedicated account roaster. Tell us your volume in the contact form and we will build a quote around it.",
  },
  {
    q: "What grind should I order?",
    a: "Choose whole bean if you have a grinder — it stays aromatic longest. Otherwise pick your brewer (espresso, pour-over, French press, moka pot) at checkout and we will grind it to match, fresh on the day it ships.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 bg-forest py-24 sm:py-28 lg:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="Everything you'd ask over a cup"
            intro="Short answers to what coffee lovers ask us most. Anything else — the contact form is just below."
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 space-y-4">
            {FAQS.map((item, i) => {
              const isOpen = openIndex === i;
              const panelId = `faq-panel-${i}`;
              const buttonId = `faq-button-${i}`;

              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-400 ${
                    isOpen
                      ? "border-gold/45 bg-cream/[0.07]"
                      : "border-gold/15 bg-cream/[0.03] hover:border-gold/30"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold sm:px-7"
                    >
                      <span
                        className={`font-heading text-base font-extrabold transition-colors duration-300 sm:text-lg ${
                          isOpen ? "text-gold" : "text-cream"
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 font-heading text-lg text-gold transition-all duration-400 ${
                          isOpen ? "rotate-45 bg-gold/15" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-6 pb-6 sm:px-7"
                  >
                    <p className="border-t border-gold/15 pt-4 font-body text-sm leading-relaxed text-cream/75 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
