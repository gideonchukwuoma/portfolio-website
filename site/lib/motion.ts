import type { Transition, Variants } from "motion/react";

/** Brief §6.9 */
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};
export const ms = { micro: 180, short: 250, reveal: 600, long: 700 } as const;
export const dur = { micro: 0.18, short: 0.25, reveal: 0.6, long: 0.7 } as const;
export const stagger = 0.05;
export const spring: Transition = { type: "spring", stiffness: 170, damping: 22 };

/** Fade + 16px rise, once (use with `viewport={{ once: true }}`). */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: dur.reveal, ease: ease.out } },
};
/** Reduced motion: crossfade only. */
export const revealReduced: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: dur.short } },
};
export const revealGroup: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: stagger } },
};
