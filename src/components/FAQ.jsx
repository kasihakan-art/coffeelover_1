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
    a: "We do. Our Café & Office plan includes wholesale beans, equipment setup, barista training and a dedicated account roaster. Tell us your volume in the order form below and we will build a quote around it.",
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
      className="scroll-mt-32 bg-white pb-24 sm:pb-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            title={
              <>
                Everything you'd ask{" "}
                <span className="text-gold-ink">over a cup</span>
              </>
            }
            intro="Short answers to what coffee lovers ask us most. Anything else — the order form is just below."
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 space-y-4">
            {FAQS.map((item, i) => {
              const isOpen = openIndex === i;
              const panelId = `faq-panel-${i}`;
              const buttonId = `faq-button-${i}`;

              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-[1.4rem] border transition-all duration-400 ${
                    isOpen
                      ? "border-gold-deep/50 bg-sand shadow-[0_20px_45px_-30px_rgba(18,39,30,0.5)]"
                      : "border-forest/10 bg-white shadow-[0_14px_35px_-28px_rgba(18,39,30,0.45)] hover:border-gold/50"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-deep sm:px-7"
                    >
                      <span
                        className={`font-heading text-base font-extrabold transition-colors duration-300 sm:text-lg ${
                          isOpen ? "text-gold-ink" : "text-forest"
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-deep/50 font-heading text-lg text-gold-ink transition-all duration-400 ${
                          isOpen ? "rotate-45 bg-gold/40" : "bg-sand/60"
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
                    <p className="border-t border-gold-deep/25 pt-4 font-body text-sm leading-relaxed text-forest/75 sm:text-base">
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
