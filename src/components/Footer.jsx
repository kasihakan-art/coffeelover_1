const NAV = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Plans" },
  { href: "#journal", label: "Journal" },
  { href: "#faq", label: "FAQ" },
];

const CONTACTS = [
  {
    icon: "📞",
    label: "Call the roastery",
    value: "+852 2123 4567",
    href: "tel:+85221234567",
  },
  {
    icon: "✉️",
    label: "Email us",
    value: "hello@abchongkong.com",
    href: "mailto:hello@abchongkong.com",
  },
  {
    icon: "📍",
    label: "Visit us",
    value: "18 Wing Lok Street, Sheung Wan, Hong Kong",
    href: "#contact",
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest pb-10 pt-16 text-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-deep font-heading text-base font-black text-forest"
              >
                ABC
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-sm font-extrabold tracking-widest">
                  ABC HONG KONG
                </span>
                <span className="block font-body text-[11px] italic text-gold">
                  Limited · Coffee = blood
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-cream/65">
              Bringing coffee lovers and local farmers together — one freshly
              roasted cup at a time.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="font-heading text-base font-extrabold text-cream">
              Navigation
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

          {/* Contact */}
          <div className="md:col-span-2 lg:col-span-2">
            <h3 className="font-heading text-base font-extrabold text-cream">
              Contact
            </h3>
            <ul className="mt-5 space-y-4">
              {CONTACTS.map((item) => (
                <li key={item.label} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-sm text-forest"
                  >
                    {item.icon}
                  </span>
                  <span className="font-body text-sm leading-relaxed text-cream/70">
                    <span className="sr-only">{item.label}: </span>
                    <a
                      href={item.href}
                      className="transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:text-gold"
                    >
                      {item.value}
                    </a>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex gap-3" aria-label="Social media links">
              <a
                href="https://github.com/kasihakan-art/coffeelover_1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ABC Hong Kong Limited on GitHub (opens in a new tab)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </a>
              {["IG", "FB", "LI"].map((social) => (
                <a
                  key={social}
                  href="#top"
                  aria-label={social}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 font-heading text-xs font-bold text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-gold/15 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-body text-xs text-cream/60">
            © {new Date().getFullYear()} ABC Hong Kong Limited. All rights
            reserved.
          </p>
          <p className="font-body text-xs italic text-gold/80">Coffee = blood</p>
        </div>
      </div>
    </footer>
  );
}
