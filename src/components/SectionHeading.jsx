/** Centred section heading in the reference style — dark words + one gold accent phrase. */
export default function SectionHeading({ title, intro, align = "center" }) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment}`}>
      <h2 className="max-w-3xl font-heading text-3xl font-black leading-tight text-forest sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-forest/65 sm:text-lg">
          {intro}
        </p>
      )}
    </div>
  );
}
