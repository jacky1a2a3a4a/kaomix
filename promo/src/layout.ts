export type Point = {
  x: number;
  y: number;
};

export const MOCKUP = {
  width: 1800,
  height: 3680,
  screenLeft: 97,
  screenTop: 94,
  screenWidth: 1606,
  screenHeight: 3493,
  contentTop: 318,
  safariTop: 3260,
  radius: 290,
} as const;

const PHONE_HEIGHT = 1640;
const PHONE_SCALE = PHONE_HEIGHT / MOCKUP.height;

export const PHONE = {
  width: MOCKUP.width * PHONE_SCALE,
  height: PHONE_HEIGHT,
  left: (1080 - MOCKUP.width * PHONE_SCALE) / 2,
  top: (1920 - PHONE_HEIGHT) / 2,
  scale: PHONE_SCALE,
} as const;

export const SCREEN_HOLE = {
  left: MOCKUP.screenLeft * PHONE.scale,
  top: MOCKUP.screenTop * PHONE.scale,
  width: MOCKUP.screenWidth * PHONE.scale,
  height: MOCKUP.screenHeight * PHONE.scale,
  radius: MOCKUP.radius * PHONE.scale,
} as const;

export const STATUS_BAR_H = (MOCKUP.contentTop - MOCKUP.screenTop) * PHONE.scale;
export const SAFARI_BAR_H =
  (MOCKUP.screenTop + MOCKUP.screenHeight - MOCKUP.safariTop) * PHONE.scale;

// 畫布、Copy 與零件格的畫面座標，供手指軌跡對位
export const CANVAS_CENTER: Point = { x: 540, y: 612 };

export const COPY_BUTTON: Point = { x: 540, y: 792 };

export const PART_CENTERS = {
  eyes: { x: 292, y: 988 },
  mouth: { x: 457, y: 988 },
  arms: { x: 622, y: 988 },
  extra: { x: 787, y: 988 },
} as const;

export const ASSEMBLED = "ヽ( ◕ ω ◕ )ﾉ";

export const DEMO_PARTS = {
  eyes: "◕ ◕",
  mouth: "ω",
  arms: "ヽ ﾉ",
} as const;

// 二次貝茲曲線取點，用來畫手指拖曳軌跡
export const quadraticPoint = (
  t: number,
  p0: Point,
  p1: Point,
  p2: Point,
): Point => {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
};

// 把進度夾在 0 到 1
export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
