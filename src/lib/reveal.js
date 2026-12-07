// One shared IntersectionObserver for every [data-reveal] element. It flips a
// data attribute once and stops observing, so reveals cost no React renders.
let observer = null;

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-inview', '');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );
  return observer;
}

export function observeReveal(element) {
  const io = getObserver();
  if (!element) return undefined;
  if (!io) {
    element.setAttribute('data-inview', '');
    return undefined;
  }
  io.observe(element);
  return () => io.unobserve(element);
}
