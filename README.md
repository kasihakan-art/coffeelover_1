# ABC Hong Kong Limited — Coffee = blood

A single-page marketing site built with **React 19 + Vite + Tailwind CSS 4**.

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Structure

```
index.html              # SEO meta, Google Fonts (Nunito + Lora), JSON-LD
src/
  index.css             # Tailwind import + theme tokens (forest/gold/cream)
  App.jsx               # page composition + skip link
  hooks/useReveal.js    # IntersectionObserver scroll-reveal hook
  components/
    Navbar.jsx          # sticky glass nav, mobile drawer
    Hero.jsx            # above-the-fold offer + animated counters
    Services.jsx        # services grid (coffee, four ways)
    Pricing.jsx         # 3-tier pricing table
    CtaBanner.jsx       # mid-page "Drink me" band
    Blog.jsx            # 3-article journal preview
    FAQ.jsx             # accessible accordion
    Contact.jsx         # glassmorphic contact form
    Footer.jsx          # closing CTA + footer
    Reveal.jsx          # fade-up reveal wrapper
    Counter.jsx         # animated stat counter
    SectionHeading.jsx  # eyebrow + heading + intro
    DrinkMeButton.jsx   # shared primary CTA
```
