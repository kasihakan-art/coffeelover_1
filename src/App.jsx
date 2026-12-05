import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Pricing from "./components/Pricing.jsx";
import CtaBanner from "./components/CtaBanner.jsx";
import FAQ from "./components/FAQ.jsx";
import Blog from "./components/Blog.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-forest font-body text-cream antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:font-heading focus:font-bold focus:text-forest"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Services />
        <Pricing />
        <CtaBanner />
        <Blog />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
