import { useMediaQuery } from './useMediaQuery';

export const useReducedMotion = () => {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
};

export const useShouldAnimate = () => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const prefersReducedMotion = useReducedMotion();

  return isDesktop && !prefersReducedMotion;
};
