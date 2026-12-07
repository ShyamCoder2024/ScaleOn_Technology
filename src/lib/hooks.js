import { useCallback, useSyncExternalStore } from 'react';

// Media queries read through useSyncExternalStore: the server snapshot is
// always `false`, so prerendered HTML and the first client render match.
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    [query],
  );
  const getSnapshot = () => window.matchMedia(query).matches;
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');
export const useReducedMotionPref = () => useMediaQuery('(prefers-reduced-motion: reduce)');

const noopSubscribe = () => () => {};

// False during prerender and the hydration pass, true afterwards. Lets
// scroll-linked styles kick in only once JavaScript is running.
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

// Scroll-linked effects only run with JavaScript and without reduced motion.
export function useScrollEffects() {
  const hydrated = useHydrated();
  const reduced = useReducedMotionPref();
  return hydrated && !reduced;
}
