import useReveal from "../hooks/useReveal.js";

/**
 * Fade-up wrapper that reveals its children on scroll.
 * Usage: <Reveal delay={150}>…</Reveal>
 */
export default function Reveal({ children, delay = 0, className = "" }) {
  const [ref, revealed] = useReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        revealed
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
