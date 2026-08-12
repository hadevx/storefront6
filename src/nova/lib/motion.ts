import type { Transition, Variants } from "framer-motion";

/**
 * One easing vocabulary for the whole site. Everything that moves borrows from
 * here, which is most of why the motion reads as a single hand.
 */
export const EASE = {
  out: [0.16, 1, 0.3, 1],
  in: [0.7, 0, 0.84, 0],
  inOut: [0.83, 0, 0.17, 1],
  soft: [0.25, 0.46, 0.45, 0.94],
} as const;

export const springSoft: Transition = { type: "spring", stiffness: 220, damping: 30, mass: 0.7 };
export const springSnap: Transition = { type: "spring", stiffness: 420, damping: 34, mass: 0.6 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE.out, delay: 0.06 * (i as number) },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE.out } },
};

/** Masked line reveal — the workhorse for headlines. */
export const lineMask: Variants = {
  hidden: { y: "110%" },
  show: (i = 0) => ({
    y: 0,
    transition: { duration: 1, ease: EASE.out, delay: 0.08 * (i as number) },
  }),
};

export const stagger = (delayChildren = 0, staggerChildren = 0.07): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

export const imageReveal: Variants = {
  hidden: { scale: 1.16, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { duration: 1.3, ease: EASE.out } },
};

export const VIEWPORT = { once: true, amount: 0.25 } as const;
export const VIEWPORT_EARLY = { once: true, amount: 0.1 } as const;
