import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const POSTS = [
  {
    tag: "Origin notes",
    date: "12 Nov 2026",
    read: "5 min read",
    title: "Why we work with local farmers in the New Territories",
    excerpt:
      "Short supply chains mean better pay for growers and brighter cups for you. A look at the relationships behind our house coffee.",
    image: `${import.meta.env.BASE_URL}images/barista.jpg`,
    alt: "A barista at work behind the ABC coffee bar",
  },
  {
    tag: "Brew guide",
    date: "28 Oct 2026",
    read: "4 min read",
    title: "The 4:6 method: a pour-over that forgives mistakes",
    excerpt:
      "Our head roaster's go-to recipe for busy mornings — one dripper, two pours of patience, zero bitterness.",
    image: `${import.meta.env.BASE_URL}images/flatlay.jpg`,
    alt: "A cup of latte art beside a croissant on a café table",
  },
  {
    tag: "Roastery",
    date: "9 Oct 2026",
    read: "6 min read",
    title: "Reading a roast curve without a chemistry degree",
    excerpt:
      "First crack, development time, and the 30 seconds that decide whether your coffee tastes like caramel or charcoal.",
    image: `${import.meta.env.BASE_URL}images/beans.jpg`,
    alt: "Freshly roasted coffee beans fresh out of the drum",
  },
];

export default function Blog() {
  return (
    <section
      id="journal"
      className="scroll-mt-32 bg-white py-20 sm:py-24"
      aria-labelledby="journal-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            title={
              <>
                Stories steeped in the{" "}
                <span className="text-gold-ink">craft</span>
              </>
            }
            intro="Field notes, brew recipes and roastery deep-dives — written by the people who actually roast your beans."
          />
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post, i) => (
            <Reveal key={post.title} delay={i * 120} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white shadow-[0_25px_55px_-35px_rgba(18,39,30,0.5)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_38px_70px_-35px_rgba(18,39,30,0.6)]">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3.5 py-1.5 font-heading text-[10px] font-extrabold uppercase tracking-widest text-gold-ink shadow-sm backdrop-blur-sm">
                    {post.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-3 font-body text-xs text-forest/70">
                    <time>{post.date}</time>
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-gold-deep"
                    />
                    <span>{post.read}</span>
                  </p>

                  <h3 className="mt-2.5 font-heading text-lg font-extrabold leading-snug text-forest transition-colors duration-300 group-hover:text-gold-deep">
                    <a
                      href="#journal"
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
                    >
                      {post.title}
                    </a>
                  </h3>

                  <p className="mt-2.5 flex-1 font-body text-sm leading-relaxed text-forest/65">
                    {post.excerpt}
                  </p>

                  <a
                    href="#journal"
                    className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-bold text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep"
                    aria-label={`Read article: ${post.title}`}
                  >
                    Read article
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
