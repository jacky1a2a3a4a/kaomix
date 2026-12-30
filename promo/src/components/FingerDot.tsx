// Utils & Configs
import { COLORS } from "../theme";
import type { Point } from "../layout";

type FingerDotProps = {
  point: Point;
  opacity: number;
  pressed?: boolean;
};

// 半透明觸控圓點，模擬手指位置
const FingerDot = (props: FingerDotProps) => {
  const size = props.pressed ? 52 : 64;

  return (
    <div
      style={{
        position: "absolute",
        left: props.point.x - size / 2,
        top: props.point.y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: COLORS.muted,
        border: "1px solid rgba(0, 0, 0, 0.12)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        opacity: props.opacity,
        pointerEvents: "none",
      }}
    />
  );
};

export default FingerDot;
