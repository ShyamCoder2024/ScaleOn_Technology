import { useEffect, useRef } from 'react';

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

// Counts up once when scrolled into view. The final value is rendered on the
// server, so crawlers and no-JS visitors always see the real number.
export function CountUp({ value, suffix = '', prefix = '', duration = 1600, className }) {
  const ref = useRef(null);
  const text = `${prefix}${value}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    node.textContent = `${prefix}0${suffix}`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          node.textContent = `${prefix}${Math.round(easeOutExpo(t) * value)}${suffix}`;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = `${prefix}${value}${suffix}`;
    };
  }, [value, suffix, prefix, duration]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
