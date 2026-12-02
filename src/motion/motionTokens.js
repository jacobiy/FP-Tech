// Brand Motion Identity — FP Technologies
// Grounded in motion-design skill: Signature easing, 3-duration palette, 3 motion layers.

export const EASE_DRAMATIC = [0.22, 1, 0.36, 1];
export const EASE_EMPHASIZED = [0.05, 0.7, 0.1, 1];
export const EASE_ACCELERATE = [0.3, 0, 1, 1];

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 380,
  damping: 26,
  mass: 0.8,
};

export const SPRING_TILT = {
  stiffness: 220,
  damping: 22,
  mass: 0.6,
};

export const DURATION = {
  quick: 0.18,
  standard: 0.42,
  dramatic: 0.72,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0.05) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const fadeUpItem = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: DURATION.standard,
      ease: EASE_DRAMATIC,
    },
  },
};

export const pageTransitionVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: EASE_DRAMATIC },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.22, ease: EASE_ACCELERATE },
  },
};
