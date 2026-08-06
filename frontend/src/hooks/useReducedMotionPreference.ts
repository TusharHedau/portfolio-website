import { useEffect, useState } from 'react';

// Read synchronously so the very first render already knows the correct value.
// Avoids the false → true state flip after paint that caused animation flickers.
const getReducedMotion = () =>
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

export const useReducedMotionPreference = () => {
  const [preferReducedMotion, setPreferReducedMotion] = useState(getReducedMotion);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const listener = (event: MediaQueryListEvent) => {
      setPreferReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => {
      mediaQuery.removeEventListener('change', listener);
    };
  }, []);

  return preferReducedMotion;
};
