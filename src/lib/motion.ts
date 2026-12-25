// 全站共用的 Motion 過渡，方便之後統一調節奏
export const SLIDE_TRANSITION = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1],
} as const;

export const LAYOUT_TRANSITION = {
  type: "spring",
  stiffness: 420,
  damping: 36,
} as const;

export const COPIED_MS = 1600;
