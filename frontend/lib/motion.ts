import type { Transition, Variants } from "framer-motion";

export const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
} as const;

export const transitionRiseIn: Transition = {
  duration: 0.7,
  ease: EASE_PREMIUM,
};

export const transitionRiseOut: Transition = {
  duration: 0.45,
  ease: EASE_PREMIUM,
};

/**
 * Primary entrance animation for headings, paragraphs, buttons, cards, and previews.
 */
export const riseIn: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: transitionRiseIn,
  },
};

/**
 * Complementary exit animation for conditional components, dialogs, and mobile menus.
 */
export const riseOut: Variants = {
  hidden: {
    opacity: 0,
    y: -24,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: transitionRiseIn,
  },
  exit: {
    opacity: 0,
    y: -24,
    scale: 0.985,
    transition: transitionRiseOut,
  },
};

/**
 * Subtle horizontal-offset rise-in for alternating feature walkthroughs.
 */
export const riseInDirectional = (direction: "left" | "right"): Variants => ({
  hidden: {
    opacity: 0,
    y: 28,
    x: direction === "left" ? -16 : 16,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    transition: transitionRiseIn,
  },
});

/**
 * Stagger container for grouped content (0.10–0.15s natural cadence).
 */
export const staggerContainer = (
  staggerDelay = 0.11,
  delayChildren = 0
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

/**
 * Stagger child item using the primary rise-in curve.
 */
export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: transitionRiseIn,
  },
};

/**
 * Subtle fade-in for icons, dividers, and secondary elements.
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Layered dashboard reveal variants.
 */
export const dashboardReveal = {
  container: {
    hidden: { opacity: 0, y: 32, scale: 0.985 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: EASE_PREMIUM,
        when: "beforeChildren" as const,
        staggerChildren: 0.1,
      },
    },
  } satisfies Variants,
  sidebar: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_PREMIUM },
    },
  } satisfies Variants,
  header: {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_PREMIUM },
    },
  } satisfies Variants,
  metrics: {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_PREMIUM },
    },
  } satisfies Variants,
  content: {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE_PREMIUM },
    },
  } satisfies Variants,
};
