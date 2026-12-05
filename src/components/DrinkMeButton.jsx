/** Reusable pill-shaped gold CTA — "Drink me". */
export default function DrinkMeButton({
  href = "#contact",
  className = "",
  size = "md",
}) {
  const sizes = {
    md: "px-7 py-3 text-base",
    lg: "px-9 py-4 text-lg",
    sm: "px-5 py-2.5 text-sm",
  };

  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-gold font-heading font-extrabold tracking-wide text-forest shadow-[0_10px_30px_-10px_rgba(217,198,165,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream hover:shadow-[0_18px_40px_-12px_rgba(217,198,165,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest ${sizes[size]} ${className}`}
    >
      Drink me
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
