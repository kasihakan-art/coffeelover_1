import { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/useReveal.js";

/** Counts up from 0 to `value` when scrolled into view. */
export default function Counter({ value, suffix = "", label, duration = 1600 }) {
  const [ref, revealed] = useReveal(0.4);
  const [count, setCount] = useState(0);
  const frame = useRef(null);

  useEffect(() => {
    if (!revealed) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setCount(value);
      return;
    }

    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.round(value * eased));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [revealed, value, duration]);

  return (
    <div ref={ref} className="flex flex-col-reverse text-center sm:text-left">
      <dt className="mt-2 text-sm tracking-wide text-cream/70">{label}</dt>
      <dd className="font-heading text-4xl font-extrabold text-gold sm:text-5xl">
        {count.toLocaleString()}
        <span aria-hidden="true">{suffix}</span>
        <span className="sr-only">
          {value.toLocaleString()}
          {suffix}
        </span>
      </dd>
    </div>
  );
}
