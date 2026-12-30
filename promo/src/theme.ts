// Remotion
import { spring } from "remotion";

export const COLORS = {
  background: "#FFFFFF",
  text: "#111111",
  muted: "rgba(0, 0, 0, 0.15)",
  card: "#FFFFFF",
  line: "rgba(0, 0, 0, 0.08)",
  shadow: "0 20px 60px rgba(0,0,0,0.06)",
} as const;

export const SPRING_CONFIG = {
  damping: 16,
  stiffness: 180,
  mass: 0.8,
} as const;

export const FONT_UI =
  '"PingFang TC", "Hiragino Sans", "Noto Sans TC", "Helvetica Neue", sans-serif';

export const FONT_KAOMOJI =
  '"PingFang TC", "Hiragino Sans", "Apple Symbols", "Noto Sans TC", sans-serif';

export const SCENE = {
  demo: 916,
  wall: 188,
  outro: 246,
  wallOverlap: 36,
} as const;

export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// 主彈簧：統一全片的微彈跳節奏
export const snapSpring = (frame: number, fps: number, delay = 0) =>
  spring({
    frame: frame - delay,
    fps,
    config: SPRING_CONFIG,
  });
