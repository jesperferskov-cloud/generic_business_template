import { useEffect, useState, type RefObject } from 'react';
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type SpringOptions,
} from 'motion/react';

/** Editorial deceleration curve for crisp, state-of-the-art reveals */
export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

/** Damped spring tuning to smooth discrete mouse-wheel scroll steps */
export const PARALLAX_SPRING: SpringOptions = {
  stiffness: 110,
  damping: 26,
  mass: 0.32,
};

/** Consistent viewport trigger settings so content never stalls invisible */
export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.18 as const,
};

/**
 * Tracks whether the viewport meets a minimum breakpoint width so multi-column
 * parallax offsets never cause vertical card overlap on single-column mobile screens.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);

  return matches;
}

/**
 * Returns a spring-smoothed scroll progress value (0..1) for a target section,
 * along with the user's reduced-motion preference.
 */
export function useSmoothedSectionScroll(
  target: RefObject<HTMLElement | null>,
  offset: NonNullable<Parameters<typeof useScroll>[0]>['offset'] = ['start end', 'end start'],
) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target,
    offset,
  });
  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);

  return {
    scrollYProgress,
    smoothProgress,
    prefersReducedMotion,
  };
}

/**
 * Maps a scroll progress MotionValue to a pixel offset, gracefully collapsing to 0
 * when reduced motion is preferred or the transform is disabled (e.g. mobile stack).
 */
export function useParallaxOffset(
  progress: MotionValue<number>,
  range: [number, number],
  enabled = true,
): MotionValue<number> {
  return useTransform(progress, [0, 1], enabled ? range : [0, 0]);
}

/**
 * Maps a scroll progress MotionValue to a percentage string offset (e.g. ['-8%', '8%']),
 * collapsing to '0%' when disabled.
 */
export function useParallaxPercent(
  progress: MotionValue<number>,
  range: [string, string],
  enabled = true,
): MotionValue<string> {
  return useTransform(progress, [0, 1], enabled ? range : ['0%', '0%']);
}
