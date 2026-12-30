export const EASE_ENTER = [0.22, 1, 0.36, 1] as const;
export const EASE_EXIT = [0.4, 0, 1, 1] as const;

export const SPRING_SNAP = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 38,
  mass: 0.7,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

export const directionalSlideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 22 : -22,
    scale: 0.992,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.2, ease: EASE_ENTER },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -18 : 18,
    scale: 0.992,
    transition: { duration: 0.13, ease: EASE_EXIT },
  }),
};

export const screenSwapVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 16 : -16,
    scale: 0.988,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.18, ease: EASE_ENTER },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -14 : 14,
    scale: 0.988,
    transition: { duration: 0.12, ease: EASE_EXIT },
  }),
};
