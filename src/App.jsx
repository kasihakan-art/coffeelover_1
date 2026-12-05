import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Pricing from "./components/Pricing.jsx";
import About from "./components/About.jsx";
import Blog from "./components/Blog.jsx";
import FAQ from "./components/FAQ.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import TornEdge from "./components/TornEdge.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-body text-forest antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:font-heading focus:font-bold focus:text-forest"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        {/* torn edge: hero → white */}
        <div className="bg-forest">
          <TornEdge color="#ffffff" />
        </div>

        <Services />
        <Pricing />

        {/* torn edge: white → sand */}
        <div className="bg-white">
          <TornEdge color="#f6e9d2" />
        </div>

        <About />

        {/* torn edge: sand → white */}
        <div className="bg-sand">
          <TornEdge color="#ffffff" />
        </div>

        <Blog />
        <FAQ />
        <Contact />

        {/* torn edge: white → forest */}
        <div className="bg-white">
          <TornEdge color="#12271e" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
