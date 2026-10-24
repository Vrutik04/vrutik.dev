/**
 * Shared animation constants used across all section components.
 * Import from this file to keep motion behaviour consistent site-wide.
 */

/** Custom cubic-bezier easing — smooth deceleration with spring-like feel */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Standard fade-up animation props for Motion's whileInView sections */
export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: EASE },
} as const;
