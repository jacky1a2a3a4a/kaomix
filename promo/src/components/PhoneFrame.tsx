// React
import type { ReactNode } from "react";

// Remotion
import { Img, staticFile } from "remotion";

// Utils & Configs
import {
  PHONE,
  SAFARI_BAR_H,
  SCREEN_HOLE,
  STATUS_BAR_H,
} from "../layout";
import { FONT_UI } from "../theme";

type PhoneFrameProps = {
  children: ReactNode;
  blur?: number;
};

// 狀態列：補上時間與系統圖示，避開 Dynamic Island
const StatusBar = () => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: 0,
      height: STATUS_BAR_H,
      padding: "0 28px",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      paddingBottom: 10,
      background: "#FFFFFF",
      color: "#111111",
      fontFamily: FONT_UI,
      fontSize: 15,
      fontWeight: 600,
    }}
  >
    <span>9:41</span>
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ letterSpacing: 1, fontSize: 11 }}>●●●●</span>
      <span
        style={{
          width: 16,
          height: 11,
          border: "1.5px solid #111111",
          borderRadius: 2,
          position: "relative",
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: 1.5,
            background: "#111111",
          }}
        />
      </span>
    </div>
  </div>
);

// 以 iPhone 15 Pro 正面外框包住網站畫面，Safari 列由素材本身蓋住底部
const PhoneFrame = (props: PhoneFrameProps) => {
  const blur = props.blur ?? 0;

  return (
    <div
      style={{
        position: "absolute",
        left: PHONE.left,
        top: PHONE.top,
        width: PHONE.width,
        height: PHONE.height,
        filter:
          blur > 0
            ? `blur(${blur}px) drop-shadow(0 24px 48px rgba(0,0,0,0.10))`
            : "drop-shadow(0 24px 48px rgba(0,0,0,0.10))",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: SCREEN_HOLE.left,
          top: SCREEN_HOLE.top,
          width: SCREEN_HOLE.width,
          height: SCREEN_HOLE.height,
          borderRadius: SCREEN_HOLE.radius,
          overflow: "hidden",
          background: "#FFFFFF",
        }}
      >
        <StatusBar />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: STATUS_BAR_H,
            bottom: SAFARI_BAR_H,
            overflow: "hidden",
          }}
        >
          {props.children}
        </div>
      </div>
      <Img
        src={staticFile("iphone-15-pro-mockup.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

export default PhoneFrame;
