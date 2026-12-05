/** Small gold eyebrow label with a hairline rule. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment}`}>
      <p className="flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.35em] text-gold">
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-r from-transparent to-gold"
        />
        {eyebrow}
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-l from-transparent to-gold"
        />
      </p>
      <h2 className="mt-5 max-w-3xl font-heading text-3xl font-extrabold leading-tight text-cream sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-cream/75 sm:text-lg">
          {intro}
        </p>
      )}
    </div>
  );
}
