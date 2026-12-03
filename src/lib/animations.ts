import type { Transition, Variants } from "motion/react";

/* One timing system for the whole site, so every motion feels related. */

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const DURATION = {
  fast: 0.45,
  base: 0.9,
  slow: 1.3,
} as const;

/** Trigger once, a little before the element reaches the viewport bottom. */
export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

export const baseTransition: Transition = { duration: DURATION.base, ease: EASE };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.base, ease: EASE } },
};

/** Text line rising out of an overflow-hidden mask. */
export const lineRise: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: DURATION.slow, ease: EASE } },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Image revealed by an inset clip-path, bottom to top. */
export const clipRevealUp: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: DURATION.slow, ease: EASE_IN_OUT },
  },
};

/** Inner image settling from a slight zoom while its mask opens. */
export const imageSettle: Variants = {
  hidden: { scale: 1.25 },
  show: { scale: 1, transition: { duration: 1.8, ease: EASE } },
};
