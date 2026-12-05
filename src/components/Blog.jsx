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
    accent: "from-gold/25",
  },
  {
    tag: "Brew guide",
    date: "28 Oct 2026",
    read: "4 min read",
    title: "The 4:6 method: a pour-over that forgives mistakes",
    excerpt:
      "Our head roaster's go-to recipe for busy mornings — one dripper, two pours of patience, zero bitterness.",
    accent: "from-[#7fa88f]/30",
  },
  {
    tag: "Roastery",
    date: "9 Oct 2026",
    read: "6 min read",
    title: "Reading a roast curve without a chemistry degree",
    excerpt:
      "First crack, development time, and the 30 seconds that decide whether your coffee tastes like caramel or charcoal.",
    accent: "from-[#c9a227]/25",
  },
];

export default function Blog() {
  return (
    <section
      id="journal"
      className="relative scroll-mt-24 bg-[#0d1f18] py-24 sm:py-28 lg:py-32"
      aria-labelledby="journal-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="From the journal"
            title="Stories steeped in the craft"
            intro="Field notes, brew recipes and roastery deep-dives — written by the people who actually roast your beans."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post, i) => (
            <Reveal key={post.title} delay={i * 130} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/15 bg-cream/[0.04] backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)]">
                {/* Decorative header band */}
                <div
                  aria-hidden="true"
                  className={`relative h-36 overflow-hidden bg-gradient-to-br ${post.accent} to-forest`}
                >
                  <span className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-cream/20" />
                  <span className="absolute bottom-4 left-5 rounded-full border border-cream/25 bg-forest/50 px-3.5 py-1 font-heading text-[10px] font-bold uppercase tracking-widest text-cream backdrop-blur-sm">
                    {post.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="flex items-center gap-3 font-body text-xs text-cream/55">
                    <time dateTime="2026-11-12">{post.date}</time>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/60" />
                    <span>{post.read}</span>
                  </p>

                  <h3 className="mt-3 font-heading text-lg font-extrabold leading-snug text-cream transition-colors duration-300 group-hover:text-gold">
                    <a
                      href="#journal"
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      {post.title}
                    </a>
                  </h3>

                  <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-cream/70">
                    {post.excerpt}
                  </p>

                  <a
                    href="#journal"
                    className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-bold text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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

        <Reveal delay={100}>
          <p className="mt-12 text-center">
            <a
              href="#journal"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-7 py-3 font-heading text-sm font-bold tracking-wide text-gold transition-all duration-300 hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1f18]"
            >
              View all articles
              <span aria-hidden="true">→</span>
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
