import DrinkMeButton from "./DrinkMeButton.jsx";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#journal", label: "Journal" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-[#0a1712] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Closing CTA */}
        <div className="flex flex-col items-center gap-6 border-b border-gold/15 pb-16 text-center">
          <p className="font-body text-lg italic text-gold sm:text-xl">
            One last sip?
          </p>
          <h2 className="max-w-2xl font-heading text-3xl font-black text-cream sm:text-4xl">
            Make coffee the best part of your day.
          </h2>
          <DrinkMeButton size="lg" href="#pricing" />
        </div>

        {/* Footer grid */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#top"
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-gold/10 font-heading text-lg font-black text-gold"
              >
                ABC
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-sm font-extrabold tracking-widest text-cream">
                  ABC HONG KONG
                </span>
                <span className="block font-body text-[11px] italic text-gold">
                  Limited · Coffee = blood
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-cream/65">
              We are a coffee provider company worked with local farmers —
              bringing single-origin freshness to every corner of Hong Kong.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-cream/70 transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Roastery
            </h3>
            <address className="mt-5 font-body text-sm not-italic leading-relaxed text-cream/70">
              18 Wing Lok Street
              <br />
              Sheung Wan, Hong Kong
              <br />
              Mon–Sat · 9:00–18:00
            </address>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Say hello
            </h3>
            <ul className="mt-5 space-y-3 font-body text-sm text-cream/70">
              <li>
                <a
                  href="mailto:hello@abchongkong.com"
                  className="transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:text-gold"
                >
                  hello@abchongkong.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+85221234567"
                  className="transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:text-gold"
                >
                  +852 2123 4567
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3" aria-label="Social media links">
              {["IG", "FB", "LI"].map((social) => (
                <a
                  key={social}
                  href="#top"
                  aria-label={social}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 font-heading text-xs font-bold text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-gold/15 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-body text-xs text-cream/50">
            © {new Date().getFullYear()} ABC Hong Kong Limited. All rights
            reserved.
          </p>
          <p className="font-body text-xs italic text-gold/80">Coffee = blood</p>
        </div>
      </div>
    </footer>
  );
}
