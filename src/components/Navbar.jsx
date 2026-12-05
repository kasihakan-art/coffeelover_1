import { useEffect, useState } from "react";
import DrinkMeButton from "./DrinkMeButton.jsx";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Plans" },
  { href: "#journal", label: "Journal" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-gold/40 bg-cream/95 py-2 pl-2.5 pr-2.5 shadow-[0_20px_45px_-20px_rgba(10,23,18,0.55)] backdrop-blur-xl sm:py-2.5"
      >
        <a
          href="#top"
          aria-label="ABC Hong Kong Limited — back to top"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded-full"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-deep font-heading text-sm font-black text-forest shadow-inner transition-transform duration-300 group-hover:rotate-12"
          >
            ABC
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-heading text-[13px] font-extrabold tracking-widest text-forest">
              ABC HONG KONG
            </span>
            <span className="block font-body text-[11px] italic leading-none text-gold-ink">
              Coffee = blood
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative font-heading text-sm font-bold tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:text-gold-deep after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:rounded-full after:bg-gold-deep after:transition-all after:duration-300 hover:text-gold-deep hover:after:w-full ${
                  i === 0
                    ? "text-gold-deep after:w-full"
                    : "text-forest/80 after:w-0"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <DrinkMeButton size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full text-forest transition-colors duration-300 hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep lg:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-current transition-transform duration-300 ${
              open ? "translate-y-1 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-current transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-current transition-transform duration-300 ${
              open ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>

        {/* Mobile dropdown card */}
        <div
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full mt-3 rounded-[1.75rem] border border-gold/30 bg-cream p-3 shadow-[0_30px_60px_-25px_rgba(10,23,18,0.5)] lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-heading text-base font-bold text-forest transition-colors duration-300 hover:bg-sand hover:text-gold-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <DrinkMeButton className="w-full" />
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
